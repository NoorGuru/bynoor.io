import { prefersReducedMotion } from './utils/reduced-motion.js';

function isReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return prefersReducedMotion();
}

/* Same curve as --ease. A document view transition snapshots the whole page,
   flashes the root, and stretches the blueprint. The era stays in its own box. */
const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';

let eraGeneration = 0;
let subGeneration = 0;

function canAnimatePanels() {
  return (
    !isReducedMotion() &&
    typeof HTMLElement !== 'undefined' &&
    typeof HTMLElement.prototype.animate === 'function'
  );
}

function clearPanelMotion(panel) {
  panel.getAnimations?.().forEach((animation) => animation.cancel());
  panel.style.zIndex = '';
  panel.inert = false;
  panel.removeAttribute('aria-hidden');
}

function contentFrameHeight(panel, frame) {
  panel.style.alignSelf = 'start';
  const height = panel.offsetHeight;
  panel.style.alignSelf = '';
  const style = getComputedStyle(frame);
  return height + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
}

function unlockFrame(frame) {
  frame.getAnimations?.().forEach((animation) => animation.cancel());
  frame.style.height = '';
  frame.style.overflow = '';
}

/** Crossfade two stacked panels. Negative distance travels the other way. */
function crossfadePanels(panels, fromIndex, toIndex, { distance = 0, duration = 220, generation, getGeneration } = {}) {
  const outgoing = panels[fromIndex];
  const incoming = panels[toIndex];

  const showOnlyIncoming = () => {
    panels.forEach((panel, index) => {
      if (panel !== incoming) {
        clearPanelMotion(panel);
        panel.hidden = true;
      }
    });
    if (incoming) {
      incoming.hidden = false;
      if (incoming.parentElement) unlockFrame(incoming.parentElement);
    }
  };

  if (!outgoing || !incoming || outgoing === incoming || !canAnimatePanels()) {
    showOnlyIncoming();
    return;
  }

  const token = generation;
  const sign = distance < 0 ? -1 : 1;
  const travel = Math.abs(distance);
  const frame = incoming.parentElement;

  panels.forEach((panel, index) => {
    if (index !== fromIndex && index !== toIndex) {
      clearPanelMotion(panel);
      panel.hidden = true;
    }
  });

  clearPanelMotion(outgoing);
  clearPanelMotion(incoming);

  const fromHeight = frame?.getBoundingClientRect().height ?? 0;
  if (frame) {
    frame.getAnimations?.().forEach((animation) => animation.cancel());
    frame.style.height = `${fromHeight}px`;
    frame.style.overflow = 'hidden';
  }

  incoming.hidden = false;
  outgoing.hidden = false;
  incoming.style.zIndex = '1';
  outgoing.style.zIndex = '0';
  outgoing.inert = true;
  outgoing.setAttribute('aria-hidden', 'true');

  const toHeight = frame ? contentFrameHeight(incoming, frame) : fromHeight;
  const heightDone = !frame || Math.abs(toHeight - fromHeight) < 1
    ? Promise.resolve()
    : frame.animate(
        [{ height: `${fromHeight}px` }, { height: `${toHeight}px` }],
        { duration, easing: EASE_OUT, fill: 'forwards' }
      ).finished;

  const out = outgoing.animate(
    [
      { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      { opacity: 0, transform: `translate3d(${sign * -travel}px, 0, 0)` },
    ],
    { duration, easing: EASE_OUT, fill: 'forwards' }
  );
  const inn = incoming.animate(
    [
      { opacity: 0, transform: `translate3d(${sign * travel}px, 0, 0)` },
      { opacity: 1, transform: 'translate3d(0, 0, 0)' },
    ],
    { duration, easing: EASE_OUT, fill: 'forwards' }
  );

  Promise.allSettled([out.finished, inn.finished, heightDone]).then(() => {
    if (token !== getGeneration()) return;
    outgoing.hidden = true;
    clearPanelMotion(outgoing);
    clearPanelMotion(incoming);
    if (frame) unlockFrame(frame);
  });
}

/**
 * Binds accessible click + arrow/Home/End keyboard switching for a tablist/tabpanel pair.
 */
function bindTabGroup({
  tablist,
  tabs,
  panels,
  stopKeyPropagation = false,
  motion = false,
  host = null,
  onActivate,
}) {
  if (!tablist || tabs.length === 0 || tabs.length !== panels.length) {
    return;
  }

  function activate(index, { focus = false } = {}) {
    const targetIndex = ((index % tabs.length) + tabs.length) % tabs.length;
    const currentSelected = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');

    if (targetIndex === currentSelected) {
      if (focus) {
        tabs[targetIndex].focus();
      }
      return;
    }

    const applyChrome = () => {
      tabs.forEach((tab, i) => {
        const selected = i === targetIndex;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        tab.classList.toggle('is-active', selected);
      });

      if (onActivate) {
        onActivate(targetIndex, tabs[targetIndex]);
      }
    };

    const useMotion = motion && canAnimatePanels() && currentSelected !== -1;

    if (motion === 'slide' && host) {
      host.dataset.switched = 'true';
    }

    if (useMotion) {
      applyChrome();
      const direction = host?.dataset.direction === 'back' ? 'back' : 'forward';
      const generation = motion === 'slide' ? ++eraGeneration : ++subGeneration;
      crossfadePanels(panels, currentSelected, targetIndex, {
        distance: motion === 'slide' ? (direction === 'back' ? -12 : 12) : 0,
        duration: motion === 'slide' ? 220 : 160,
        generation,
        getGeneration: () => (motion === 'slide' ? eraGeneration : subGeneration),
      });
    } else {
      panels.forEach((panel, i) => {
        panel.hidden = i !== targetIndex;
      });
      applyChrome();
    }

    if (focus) {
      tabs[targetIndex].focus();
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      activate(index);
    });
  });

  tablist.addEventListener('keydown', (event) => {
    const currentIndex = tabs.findIndex(
      (tab) => tab === document.activeElement || tab.getAttribute('aria-selected') === 'true'
    );
    if (currentIndex === -1) return;

    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = currentIndex + 1;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = currentIndex - 1;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      if (stopKeyPropagation) {
        event.stopPropagation();
      }
      activate(nextIndex, { focus: true });
    }
  });

  return activate;
}

const SWIPE_MIN_PX = 48;

/**
 * Calls onSwipe(+1 | -1) for a deliberate horizontal touch swipe; vertical scrolling is untouched.
 */
function bindSwipe(el, onSwipe) {
  if (!el) return;
  let startX = 0;
  let startY = 0;
  let tracking = false;

  el.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch') return;
    tracking = true;
    startX = event.clientX;
    startY = event.clientY;
  });

  el.addEventListener('pointerup', (event) => {
    if (!tracking) return;
    tracking = false;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) >= SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 1.5) {
      onSwipe(dx < 0 ? 1 : -1);
    }
  });

  el.addEventListener('pointercancel', () => {
    tracking = false;
  });
}

/**
 * Interactive evolution console for The Wizard flagship card.
 * Manages accessible ARIA tabs, panels, the stepped rail, stepper buttons, swipe,
 * and the v5 deep-dive subtabs.
 */
export function initWizardConsole(root = document) {
  const consoles = root.querySelectorAll('[data-wizard-console]');

  consoles.forEach((consoleEl) => {
    const tablist = consoleEl.querySelector('[role="tablist"]');
    const tabs = Array.from(consoleEl.querySelectorAll('[data-wizard-tab]'));
    const panels = Array.from(consoleEl.querySelectorAll('[data-wizard-panel]'));
    const counter = consoleEl.querySelector('[data-wizard-counter]');
    const prevBtn = consoleEl.querySelector('[data-wizard-prev]');
    const nextBtn = consoleEl.querySelector('[data-wizard-next]');

    let activeIndex = Math.max(
      0,
      tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true')
    );
    let forcedDirection = null;

    const activateEra = bindTabGroup({
      tablist,
      tabs,
      panels,
      motion: 'slide',
      host: consoleEl,
      onActivate(targetIndex, activeTab) {
        const direction = forcedDirection || (targetIndex >= activeIndex ? 'forward' : 'back');
        forcedDirection = null;
        consoleEl.dataset.direction = direction;
        activeIndex = targetIndex;

        tabs.forEach((tab, i) => {
          tab.classList.toggle('is-passed', i < targetIndex);
        });

        if (counter) {
          const period = activeTab.dataset.period || '';
          counter.textContent = period
            ? `Era ${targetIndex + 1} of ${tabs.length} · ${period}`
            : `Era ${targetIndex + 1} of ${tabs.length}`;
        }
      },
    });

    if (!activateEra) return;

    const step = (delta) => {
      forcedDirection = delta > 0 ? 'forward' : 'back';
      activateEra(activeIndex + delta);
    };

    prevBtn?.addEventListener('click', () => step(-1));
    nextBtn?.addEventListener('click', () => step(1));
    bindSwipe(consoleEl.querySelector('[data-wizard-swipe]'), step);
  });

  root.querySelectorAll('[data-wizard-subtabs]').forEach((groupEl) => {
    bindTabGroup({
      tablist: groupEl.querySelector('[role="tablist"]'),
      tabs: Array.from(groupEl.querySelectorAll('[data-wizard-subtab]')),
      panels: Array.from(groupEl.querySelectorAll('[data-wizard-subpanel]')),
      stopKeyPropagation: true,
      motion: 'fade',
    });
  });
}
