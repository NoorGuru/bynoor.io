import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  CAL_NAMESPACE,
  CAL_ORIGIN,
  extractCalLink,
  formatAmmanTime,
  initCalModal,
} from '../../src/scripts/cal-modal.js';

function createModalDom() {
  document.body.innerHTML = `
    <a href="https://cal.com/mohammad-noor" target="_blank" rel="noopener" id="trigger-default">
      Book a conversation
    </a>
    <a href="https://cal.com/mohammad-noor/30min" target="_blank" rel="noopener" id="trigger-slug">
      Book 30min
    </a>
    <dialog
      class="cal-modal"
      id="cal-booking-modal"
      aria-labelledby="cal-modal-title"
      aria-describedby="cal-modal-subtitle"
      data-cal-state="idle"
      data-cal-view="profile"
    >
      <div class="cal-modal__shell">
        <div class="cal-modal__handle" aria-hidden="true"></div>
        <aside class="cal-modal__rail">
          <div class="cal-modal__eyebrow">
            <span class="cal-modal__status-dot"></span>
            <span>Direct · bynoor.io</span>
            <span class="cal-modal__status-pill" data-cal-status-pill>Live</span>
          </div>
          <div class="cal-modal__host">
            <h2 id="cal-modal-title">Book a conversation</h2>
            <p id="cal-modal-subtitle">Mohammad Noor Abu Khlaif</p>
          </div>
          <div class="cal-modal__clock">
            <span data-cal-amman-time>Amman · GMT+3</span>
            <span data-cal-amman-period></span>
          </div>
          <div class="cal-modal__sdk-card" data-cal-sdk-card>
            <span data-cal-sdk-title>Powered by Cal.com</span>
            <span data-cal-sdk-note>Choose a time in your timezone</span>
          </div>
          <button type="button" data-cal-copy-email="hi@bynoor.io">
            <span>hi@bynoor.io</span>
            <span data-cal-copy-hint>Copy</span>
          </button>
        </aside>
        <header class="cal-modal__topbar">
          <button type="button" data-cal-back hidden aria-label="Back to all meeting types">All meetings</button>
          <span data-cal-url-label>cal.com/mohammad-noor</span>
          <a href="https://cal.com/mohammad-noor" target="_blank" rel="noopener noreferrer" data-cal-external>
            Open in new tab
          </a>
          <button type="button" data-cal-close aria-label="Close booking dialog">Close</button>
        </header>
        <div class="cal-modal__stage">
          <p class="sr-only" role="status" aria-live="polite" data-cal-live></p>
          <div data-cal-skeleton>
            <div data-cal-slow-hint hidden>
              <a href="https://cal.com/mohammad-noor" target="_blank" rel="noopener noreferrer" data-cal-external>Open in new tab</a>
            </div>
          </div>
          <div class="cal-modal__embed-scroll">
            <div id="cal-modal-embed" data-cal-embed></div>
          </div>
          <div data-cal-fallback hidden>
            <a href="https://cal.com/mohammad-noor" target="_blank" rel="noopener noreferrer" data-cal-external>Open cal.com/mohammad-noor</a>
            <button type="button" data-cal-retry>Try inline again</button>
          </div>
        </div>
      </div>
    </dialog>
  `;

  const dialog = document.getElementById('cal-booking-modal');
  dialog.showModal = vi.fn(() => {
    dialog.setAttribute('open', '');
  });
  dialog.close = vi.fn(() => {
    dialog.removeAttribute('open');
  });
  return dialog;
}

function createMockCalSdk() {
  const calls = [];
  const nsCalls = [];
  const listeners = new Map();

  const nsFn = vi.fn((method, arg) => {
    nsCalls.push([method, arg]);
    if (method === 'on' && arg?.action && typeof arg.callback === 'function') {
      if (!listeners.has(arg.action)) {
        listeners.set(arg.action, []);
      }
      listeners.get(arg.action).push(arg.callback);
    }
  });

  const Cal = vi.fn((method, ...args) => {
    calls.push([method, ...args]);
    if (method === 'init' && typeof args[0] === 'string') {
      Cal.ns[args[0]] = nsFn;
    }
  });
  Cal.ns = {};

  function emit(action, data = {}) {
    const callbacks = listeners.get(action) || [];
    callbacks.forEach((cb) => cb({ detail: { type: action, namespace: CAL_NAMESPACE, data } }));
  }

  const embedLoader = vi.fn(() => {
    window.Cal = Cal;
    return Cal;
  });

  return { Cal, nsFn, calls, nsCalls, emit, embedLoader };
}

let controller = null;

beforeEach(() => {
  vi.restoreAllMocks();
  delete window.Cal;
  delete window.gtag;
  document.documentElement.className = '';
});

afterEach(() => {
  controller?.destroy();
  controller = null;
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('cal-modal helpers', () => {
  it('formatAmmanTime formats Asia/Amman time cleanly', () => {
    const fixedDate = new Date('2026-12-15T17:54:00Z');
    const result = formatAmmanTime(fixedDate);
    expect(result.timeLabel).toContain('Amman ·');
    expect(result.periodLabel).toBe('GMT+3');
  });

  it('extractCalLink resolves base and slugged URLs safely', () => {
    expect(extractCalLink('https://cal.com/mohammad-noor')).toEqual({
      calLink: 'mohammad-noor',
      externalUrl: 'https://cal.com/mohammad-noor',
      displayLabel: 'cal.com/mohammad-noor',
    });

    expect(extractCalLink('https://cal.com/mohammad-noor/30min/')).toEqual({
      calLink: 'mohammad-noor/30min',
      externalUrl: 'https://cal.com/mohammad-noor/30min',
      displayLabel: 'cal.com/mohammad-noor/30min',
    });

    expect(extractCalLink('https://cal.com/other-user')).toEqual({
      calLink: 'mohammad-noor',
      externalUrl: 'https://cal.com/mohammad-noor',
      displayLabel: 'cal.com/mohammad-noor',
    });
  });
});

describe('initCalModal', () => {
  it('intercepts normal Cal link clicks and initializes the official Cal SDK lazily', () => {
    const dialog = createModalDom();
    const sdk = createMockCalSdk();
    controller = initCalModal({ embedLoader: sdk.embedLoader });

    expect(sdk.embedLoader).not.toHaveBeenCalled();

    const trigger = document.getElementById('trigger-default');
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    trigger.dispatchEvent(clickEvent);

    expect(clickEvent.defaultPrevented).toBe(true);
    expect(dialog.showModal).toHaveBeenCalledTimes(1);
    expect(document.documentElement.classList.contains('cal-modal-open')).toBe(true);
    expect(dialog.getAttribute('data-cal-state')).toBe('loading');

    expect(sdk.embedLoader).toHaveBeenCalledWith('https://app.cal.com/embed/embed.js');
    expect(sdk.calls).toContainEqual(['init', CAL_NAMESPACE, { origin: CAL_ORIGIN }]);

    const uiCall = sdk.nsCalls.find(([method]) => method === 'ui');
    expect(uiCall).toBeDefined();
    expect(uiCall[1].cssVarsPerTheme.light['cal-brand']).toBe('#265138');

    const inlineCall = sdk.nsCalls.find(([method]) => method === 'inline');
    expect(inlineCall).toBeDefined();
    expect(inlineCall[1].calLink).toBe('mohammad-noor');
    expect(inlineCall[1].elementOrSelector).toBe(document.getElementById('cal-modal-embed'));

    const registeredActions = sdk.nsCalls
      .filter(([method]) => method === 'on')
      .map(([, cfg]) => cfg.action);
    expect(registeredActions).toEqual(
      expect.arrayContaining([
        'linkReady',
        'linkFailed',
        'eventTypeSelected',
        'bookingSuccessfulV2',
        '__closeIframe',
      ])
    );
  });

  it('does not intercept modifier clicks or [data-cal-external] links', () => {
    const dialog = createModalDom();
    const sdk = createMockCalSdk();
    controller = initCalModal({ embedLoader: sdk.embedLoader });

    const trigger = document.getElementById('trigger-default');
    for (const mod of [{ metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { altKey: true }]) {
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0, ...mod });
      trigger.dispatchEvent(ev);
      expect(ev.defaultPrevented).toBe(false);
    }

    const externalLink = dialog.querySelector('[data-cal-external]');
    const extEv = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    externalLink.dispatchEvent(extEv);
    expect(extEv.defaultPrevented).toBe(false);
    expect(dialog.showModal).not.toHaveBeenCalled();
    expect(sdk.embedLoader).not.toHaveBeenCalled();
  });

  it('handles SDK lifecycle events: linkReady, eventTypeSelected, bookingSuccessfulV2, and linkFailed + retry', () => {
    vi.useFakeTimers();
    const dialog = createModalDom();
    const sdk = createMockCalSdk();
    window.gtag = vi.fn();
    controller = initCalModal({ embedLoader: sdk.embedLoader, slowTimeoutMs: 5000 });

    document.getElementById('trigger-default').click();

    // Slow hint appears if loading exceeds timeout
    const slowHint = dialog.querySelector('[data-cal-slow-hint]');
    expect(slowHint.hidden).toBe(true);
    vi.advanceTimersByTime(5000);
    expect(slowHint.hidden).toBe(false);

    // linkReady transitions to ready and hides slow hint
    sdk.emit('linkReady');
    expect(dialog.getAttribute('data-cal-state')).toBe('ready');
    expect(slowHint.hidden).toBe(true);
    expect(dialog.querySelector('[data-cal-live]').textContent).toBe('Schedule loaded');

    // Back button starts hidden in profile view
    const backBtn = dialog.querySelector('[data-cal-back]');
    expect(backBtn.hidden).toBe(true);
    expect(dialog.getAttribute('data-cal-view')).toBe('profile');

    // eventTypeSelected updates external links, URL pill, SDK card, and reveals back button
    sdk.emit('eventTypeSelected', {
      eventType: { title: '30 Min Intro Call', slug: '30min' },
    });
    expect(backBtn.hidden).toBe(false);
    expect(dialog.getAttribute('data-cal-view')).toBe('event');
    expect(dialog.querySelector('[data-cal-sdk-title]').textContent).toBe('30 Min Intro Call');
    expect(dialog.querySelector('[data-cal-url-label]').textContent).toBe('cal.com/mohammad-noor/30min');
    dialog.querySelectorAll('[data-cal-external]').forEach((el) => {
      expect(el.getAttribute('href')).toBe('https://cal.com/mohammad-noor/30min');
    });

    // Clicking back resets to profile list and hides back button
    const inlineCallsBeforeBack = sdk.nsCalls.filter(([m]) => m === 'inline').length;
    backBtn.click();
    expect(backBtn.hidden).toBe(true);
    expect(dialog.getAttribute('data-cal-view')).toBe('profile');
    expect(dialog.querySelector('[data-cal-url-label]').textContent).toBe('cal.com/mohammad-noor');
    dialog.querySelectorAll('[data-cal-external]').forEach((el) => {
      expect(el.getAttribute('href')).toBe('https://cal.com/mohammad-noor');
    });
    const inlineCalls = sdk.nsCalls.filter(([m]) => m === 'inline');
    expect(inlineCalls.length).toBe(inlineCallsBeforeBack + 1);
    expect(inlineCalls.at(-1)[1].calLink).toBe('mohammad-noor');

    // navigatedToBooker also reveals back button
    sdk.emit('navigatedToBooker');
    expect(backBtn.hidden).toBe(false);
    expect(dialog.getAttribute('data-cal-view')).toBe('event');

    // bookingSuccessfulV2 updates status to confirmed and tracks analytics
    sdk.emit('bookingSuccessfulV2', { title: '30 Min Intro Call' });
    expect(dialog.getAttribute('data-cal-state')).toBe('confirmed');
    expect(dialog.querySelector('[data-cal-status-pill]').textContent).toBe('Confirmed');
    expect(window.gtag).toHaveBeenCalledWith('event', 'cal_booking_confirmed', {
      event_category: 'engagement',
    });

    // linkFailed reveals fallback panel, and retry re-mounts
    sdk.emit('linkFailed');
    expect(dialog.getAttribute('data-cal-state')).toBe('error');
    const fallback = dialog.querySelector('[data-cal-fallback]');
    expect(fallback.hidden).toBe(false);

    const callsBeforeRetry = sdk.embedLoader.mock.calls.length;
    dialog.querySelector('[data-cal-retry]').click();
    expect(sdk.embedLoader.mock.calls.length).toBe(callsBeforeRetry + 1);
    expect(fallback.hidden).toBe(true);
    expect(dialog.getAttribute('data-cal-state')).toBe('loading');
  });

  it('closes on close button, backdrop click, and cancel event while restoring focus', () => {
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })));
    const dialog = createModalDom();
    const sdk = createMockCalSdk();
    controller = initCalModal({ embedLoader: sdk.embedLoader });

    const trigger = document.getElementById('trigger-default');
    const focusSpy = vi.spyOn(trigger, 'focus');

    // Open and close via close button
    trigger.click();
    expect(dialog.hasAttribute('open')).toBe(true);
    dialog.querySelector('[data-cal-close]').click();
    expect(dialog.close).toHaveBeenCalledTimes(1);
    expect(dialog.hasAttribute('open')).toBe(false);
    expect(document.documentElement.classList.contains('cal-modal-open')).toBe(false);
    expect(focusSpy).toHaveBeenCalled();

    // Open and close via backdrop click
    trigger.click();
    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(dialog.hasAttribute('open')).toBe(false);

    // Open and close via Escape (cancel event)
    trigger.click();
    const cancelEv = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancelEv);
    expect(cancelEv.defaultPrevented).toBe(true);
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('copies email inline and resets the hint label after 2s', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const dialog = createModalDom();
    const sdk = createMockCalSdk();
    controller = initCalModal({ embedLoader: sdk.embedLoader });

    const copyBtn = dialog.querySelector('[data-cal-copy-email]');
    const hint = dialog.querySelector('[data-cal-copy-hint]');
    await copyBtn.click();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith('hi@bynoor.io');
    expect(copyBtn.dataset.copied).toBe('true');
    expect(hint.textContent).toBe('Copied');

    vi.advanceTimersByTime(2000);
    expect(copyBtn.dataset.copied).toBeUndefined();
    expect(hint.textContent).toBe('Copy');
  });
});
