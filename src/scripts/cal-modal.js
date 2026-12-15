import EmbedSnippet from '@calcom/embed-snippet';
import { CAL_BASE, EMAIL } from '../data/work-with-me.js';

export const CAL_ORIGIN = 'https://app.cal.com';
export const CAL_SCRIPT_URL = 'https://app.cal.com/embed/embed.js';
export const CAL_NAMESPACE = 'bynoor-booking';
export const CAL_USERNAME = 'mohammad-noor';

const CSS_VARS_LIGHT = {
  'cal-brand': '#265138',
  'cal-brand-emphasis': '#1d3e2b',
  'cal-brand-text': '#f5f4f2',
  'cal-brand-subtle': '#dce6df',
  'cal-brand-accent': '#f5f4f2',
  'cal-text': '#2a2621',
  'cal-text-emphasis': '#1a1714',
  'cal-text-subtle': '#57524b',
  'cal-text-muted': '#7a736a',
  'cal-text-inverted': '#f5f4f2',
  'cal-bg': '#fbfbfa',
  'cal-bg-emphasis': '#ebe9e4',
  'cal-bg-subtle': '#f5f4f2',
  'cal-bg-muted': '#f2f0ec',
  'cal-bg-inverted': '#1d3e2b',
  'cal-border': '#ddd8ce',
  'cal-border-emphasis': '#265138',
  'cal-border-subtle': '#e8e4dc',
  'cal-border-muted': '#efece6',
  'cal-border-booker': 'transparent',
  'cal-border-booker-width': '0px',
};

/**
 * Format Noor's local time in Amman (GMT+3) for the modal editorial rail.
 * @param {Date} [date]
 * @returns {{ timeLabel: string, periodLabel: string }}
 */
export function formatAmmanTime(date = new Date()) {
  try {
    const time = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Amman',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
    return {
      timeLabel: `Amman · ${time}`,
      periodLabel: 'GMT+3',
    };
  } catch {
    return {
      timeLabel: 'Amman · GMT+3',
      periodLabel: '',
    };
  }
}

/**
 * Parse a Cal.com URL into an SDK calLink, external URL, and display label.
 * @param {string | null | undefined} href
 * @returns {{ calLink: string, externalUrl: string, displayLabel: string }}
 */
export function extractCalLink(href) {
  let calLink = CAL_USERNAME;

  if (typeof href === 'string' && href.trim()) {
    try {
      const parsed = new URL(href, 'https://cal.com');
      const cleaned = parsed.pathname.replace(/^\/+|\/+$/g, '');
      if (cleaned === CAL_USERNAME || cleaned.startsWith(`${CAL_USERNAME}/`)) {
        calLink = cleaned;
      }
    } catch {
      // Keep default username
    }
  }

  return {
    calLink,
    externalUrl: `https://cal.com/${calLink}`,
    displayLabel: `cal.com/${calLink}`,
  };
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

async function writeClipboard(text) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * Initialize the editorial Cal.com booking modal and progressive link interception.
 * @param {{ embedLoader?: Function, slowTimeoutMs?: number }} [options]
 */
export function initCalModal({ embedLoader = EmbedSnippet, slowTimeoutMs = 8000 } = {}) {
  const dialog = document.getElementById('cal-booking-modal');
  if (!dialog) return null;

  const shell = dialog.querySelector('.cal-modal__shell');
  const embedEl = dialog.querySelector('[data-cal-embed]');
  const embedScrollEl = dialog.querySelector('.cal-modal__embed-scroll');
  const fallbackEl = dialog.querySelector('[data-cal-fallback]');
  const slowHintEl = dialog.querySelector('[data-cal-slow-hint]');
  const urlLabelEl = dialog.querySelector('[data-cal-url-label]');
  const externalLinks = Array.from(dialog.querySelectorAll('[data-cal-external]'));
  const backBtn = dialog.querySelector('[data-cal-back]');
  const closeBtn = dialog.querySelector('[data-cal-close]');
  const retryBtn = dialog.querySelector('[data-cal-retry]');
  const copyBtn = dialog.querySelector('[data-cal-copy-email]');
  const copyHintEl = dialog.querySelector('[data-cal-copy-hint]');
  const statusPillEl = dialog.querySelector('[data-cal-status-pill]');
  const sdkTitleEl = dialog.querySelector('[data-cal-sdk-title]');
  const sdkNoteEl = dialog.querySelector('[data-cal-sdk-note]');
  const liveEl = dialog.querySelector('[data-cal-live]');
  const ammanTimeEl = dialog.querySelector('[data-cal-amman-time]');
  const ammanPeriodEl = dialog.querySelector('[data-cal-amman-period]');

  let currentState = 'idle';
  let mountedCalLink = null;
  let listenersAttached = false;
  let lastTrigger = null;
  let clockTimer = null;
  let slowTimer = null;
  let closeTimer = null;
  let copyTimer = null;

  function setState(nextState) {
    currentState = nextState;
    dialog.setAttribute('data-cal-state', nextState);
  }

  function setView(view) {
    dialog.setAttribute('data-cal-view', view);
    if (backBtn) {
      backBtn.hidden = view !== 'event';
    }
  }

  function announce(text) {
    if (liveEl) {
      liveEl.textContent = text;
    }
  }

  function updateExternalTarget(externalUrl, displayLabel) {
    externalLinks.forEach((el) => {
      el.setAttribute('href', externalUrl);
    });
    if (urlLabelEl) {
      urlLabelEl.textContent = displayLabel;
    }
  }

  function updateClock() {
    const { timeLabel, periodLabel } = formatAmmanTime();
    if (ammanTimeEl) ammanTimeEl.textContent = timeLabel;
    if (ammanPeriodEl) ammanPeriodEl.textContent = periodLabel;
  }

  function clearSlowTimer() {
    if (slowTimer) {
      clearTimeout(slowTimer);
      slowTimer = null;
    }
  }

  function showFallback() {
    clearSlowTimer();
    setState('error');
    if (slowHintEl) slowHintEl.hidden = true;
    if (fallbackEl) fallbackEl.hidden = false;
    if (statusPillEl) statusPillEl.textContent = 'Direct';
    if (sdkTitleEl) sdkTitleEl.textContent = 'Open in new tab';
    if (sdkNoteEl) sdkNoteEl.textContent = 'Inline embed unavailable in this context';
    announce('Inline schedule could not load. Use Open in new tab.');
  }

  function attachNamespaceListeners(ns) {
    if (listenersAttached) return;
    listenersAttached = true;

    ns('on', {
      action: 'linkReady',
      callback: () => {
        clearSlowTimer();
        setState('ready');
        if (slowHintEl) slowHintEl.hidden = true;
        if (fallbackEl) fallbackEl.hidden = true;
        if (statusPillEl) statusPillEl.textContent = 'Live';
        announce('Schedule loaded');
      },
    });

    ns('on', {
      action: 'linkFailed',
      callback: () => {
        showFallback();
      },
    });

    ns('on', {
      action: 'eventTypeSelected',
      callback: (event) => {
        setView('event');
        const eventType = event?.detail?.data?.eventType;
        if (eventType?.title && sdkTitleEl) {
          sdkTitleEl.textContent = eventType.title;
        }
        if (sdkNoteEl) {
          sdkNoteEl.textContent = 'Pick a date and time';
        }
        const rawSlug = typeof eventType?.slug === 'string' ? eventType.slug.trim() : '';
        const safeSlug = rawSlug.replace(/[^a-zA-Z0-9_-]/g, '');
        if (safeSlug) {
          updateExternalTarget(
            `${CAL_BASE}/${safeSlug}`,
            `cal.com/${CAL_USERNAME}/${safeSlug}`
          );
        }
      },
    });

    ns('on', {
      action: 'navigatedToBooker',
      callback: () => {
        setView('event');
      },
    });

    ns('on', {
      action: 'bookingSuccessfulV2',
      callback: (event) => {
        clearSlowTimer();
        setState('confirmed');
        if (statusPillEl) statusPillEl.textContent = 'Confirmed';
        const title = event?.detail?.data?.title;
        if (sdkTitleEl) sdkTitleEl.textContent = title || 'Session booked';
        if (sdkNoteEl) sdkNoteEl.textContent = 'Calendar invite sent to your email';
        announce('Booking confirmed');
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'cal_booking_confirmed', {
            event_category: 'engagement',
          });
        }
      },
    });

    ns('on', {
      action: '__closeIframe',
      callback: () => {
        close();
      },
    });
  }

  function mountCalEmbed(calLink) {
    if (!embedEl) return;

    setState('loading');
    if (fallbackEl) fallbackEl.hidden = true;
    if (slowHintEl) slowHintEl.hidden = true;
    if (statusPillEl) statusPillEl.textContent = 'Live';
    if (sdkTitleEl) sdkTitleEl.textContent = 'Powered by Cal.com';
    if (sdkNoteEl) sdkNoteEl.textContent = 'Choose a time in your timezone';

    clearSlowTimer();
    slowTimer = setTimeout(() => {
      if (currentState === 'loading' && slowHintEl) {
        slowHintEl.hidden = false;
      }
    }, slowTimeoutMs);

    try {
      const Cal = embedLoader(CAL_SCRIPT_URL);
      if (typeof Cal !== 'function') {
        showFallback();
        return;
      }

      Cal('init', CAL_NAMESPACE, { origin: CAL_ORIGIN });
      const ns = Cal.ns?.[CAL_NAMESPACE] || Cal;

      const scriptEl = document.querySelector('script[src*="app.cal.com/embed/embed.js"]');
      if (scriptEl) {
        scriptEl.addEventListener(
          'error',
          () => {
            if (currentState !== 'ready' && currentState !== 'confirmed') {
              showFallback();
            }
          },
          { once: true }
        );
      }

      ns('ui', {
        theme: 'light',
        hideEventTypeDetails: false,
        layout: 'month_view',
        styles: {
          branding: { brandColor: '#265138' },
        },
        cssVarsPerTheme: {
          light: CSS_VARS_LIGHT,
        },
      });

      attachNamespaceListeners(ns);

      ns('inline', {
        elementOrSelector: embedEl,
        calLink,
        config: {
          layout: 'month_view',
          theme: 'light',
        },
      });

      mountedCalLink = calLink;
    } catch {
      showFallback();
    }
  }

  function open({ href = CAL_BASE, trigger = null } = {}) {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    lastTrigger = trigger || document.activeElement;
    const { calLink, externalUrl, displayLabel } = extractCalLink(href);

    updateClock();
    if (clockTimer) clearInterval(clockTimer);
    clockTimer = setInterval(updateClock, 30000);

    document.documentElement.classList.add('cal-modal-open');
    dialog.classList.remove('is-closing');

    if (!dialog.hasAttribute('open')) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }

    if (prefersReducedMotion() || typeof requestAnimationFrame !== 'function') {
      dialog.classList.add('is-open');
    } else {
      requestAnimationFrame(() => {
        dialog.classList.add('is-open');
      });
    }

    if (!mountedCalLink || mountedCalLink !== calLink || currentState === 'error') {
      updateExternalTarget(externalUrl, displayLabel);
      setView(calLink === CAL_USERNAME ? 'profile' : 'event');
      if (mountedCalLink && mountedCalLink !== calLink && embedEl) {
        embedEl.innerHTML = '';
      }
      mountCalEmbed(calLink);
    }
  }

  function finishClose() {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    dialog.classList.remove('is-open', 'is-closing');

    if (dialog.hasAttribute('open')) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }

    document.documentElement.classList.remove('cal-modal-open');

    if (
      lastTrigger &&
      lastTrigger.isConnected &&
      typeof lastTrigger.focus === 'function'
    ) {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  function close() {
    if (!dialog.hasAttribute('open')) return;

    if (clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
    clearSlowTimer();

    if (prefersReducedMotion() || typeof dialog.close !== 'function' || !shell) {
      finishClose();
      return;
    }

    dialog.classList.remove('is-open');
    dialog.classList.add('is-closing');

    const onEnd = (e) => {
      if (e.target !== shell) return;
      shell.removeEventListener('transitionend', onEnd);
      finishClose();
    };

    shell.addEventListener('transitionend', onEnd);
    closeTimer = setTimeout(() => {
      shell.removeEventListener('transitionend', onEnd);
      finishClose();
    }, 220);
  }

  function handleDocumentClick(e) {
    const link = e.target?.closest?.(
      `a[href^="https://cal.com/${CAL_USERNAME}"]:not([data-cal-external])`
    );
    if (!link) return;

    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      e.defaultPrevented
    ) {
      return;
    }

    e.preventDefault();
    open({ href: link.getAttribute('href'), trigger: link });
  }

  document.addEventListener('click', handleDocumentClick);

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      setView('profile');
      updateExternalTarget(CAL_BASE, `cal.com/${CAL_USERNAME}`);
      if (embedEl) {
        embedEl.innerHTML = '';
      }
      if (embedScrollEl) {
        embedScrollEl.scrollTop = 0;
      }
      mountCalEmbed(CAL_USERNAME);
      if (closeBtn && typeof closeBtn.focus === 'function') {
        closeBtn.focus({ preventScroll: true });
      }
      announce('Showing all meeting types');
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => close());
  }

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      close();
    }
  });

  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });

  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      if (embedEl) {
        embedEl.innerHTML = '';
      }
      if (window.Cal && !window.Cal.instance) {
        window.Cal.loaded = false;
        const failedScript = document.querySelector('script[src*="app.cal.com/embed/embed.js"]');
        if (failedScript) {
          failedScript.remove();
        }
      }
      mountCalEmbed(mountedCalLink || CAL_USERNAME);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const address = copyBtn.getAttribute('data-cal-copy-email') || EMAIL;
      const ok = await writeClipboard(address);
      if (!ok) return;

      copyBtn.dataset.copied = 'true';
      if (copyHintEl) copyHintEl.textContent = 'Copied';
      announce(`${address} copied to clipboard`);

      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        delete copyBtn.dataset.copied;
        if (copyHintEl) copyHintEl.textContent = 'Copy';
      }, 2000);
    });
  }

  return {
    open,
    close,
    destroy() {
      document.removeEventListener('click', handleDocumentClick);
      if (clockTimer) clearInterval(clockTimer);
      clearSlowTimer();
      if (closeTimer) clearTimeout(closeTimer);
      if (copyTimer) clearTimeout(copyTimer);
    },
  };
}
