import { prefersReducedMotion } from './utils/reduced-motion.js';

function isReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return prefersReducedMotion();
}

let activeTransitions = 0;

/**
 * Runs a DOM state switch inside document.startViewTransition() when supported
 * and reduced motion is not requested, falling back to a synchronous update.
 */
function runWithViewTransition(updateDom) {
  if (
    typeof document === 'undefined' ||
    typeof document.startViewTransition !== 'function' ||
    isReducedMotion()
  ) {
    updateDom();
    return null;
  }

  const rootEl = document.documentElement;
  activeTransitions += 1;
  rootEl.classList.add('wizard-vt-active');

  let transition;
  try {
    transition = document.startViewTransition(() => {
      updateDom();
    });
  } catch {
    activeTransitions = Math.max(0, activeTransitions - 1);
    if (activeTransitions === 0) {
      rootEl.classList.remove('wizard-vt-active');
    }
    updateDom();
    return null;
  }

  Promise.resolve(transition?.finished)
    .catch(() => {})
    .finally(() => {
      activeTransitions = Math.max(0, activeTransitions - 1);
      if (activeTransitions === 0) {
        rootEl.classList.remove('wizard-vt-active');
      }
    });

  return transition;
}

/**
 * Binds accessible click + arrow/Home/End keyboard switching for a tablist/tabpanel pair.
 */
function bindTabGroup({
  tablist,
  tabs,
  panels,
  stopKeyPropagation = false,
  useViewTransition = false,
  onActivate,
}) {
  if (!tablist || tabs.length === 0 || tabs.length !== panels.length) {
    return;
  }

  function activate(index, { focus = false } = {}) {
    const targetIndex = ((index % tabs.length) + tabs.length) % tabs.length;
    const currentSelected = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');

    if (useViewTransition && targetIndex === currentSelected) {
      if (focus) {
        tabs[targetIndex].focus();
      }
      return;
    }

    const applyDom = () => {
      tabs.forEach((tab, i) => {
        const selected = i === targetIndex;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        tab.classList.toggle('is-active', selected);
      });

      panels.forEach((panel, i) => {
        panel.hidden = i !== targetIndex;
      });

      if (onActivate) {
        onActivate(targetIndex, tabs[targetIndex]);
      }
    };

    if (useViewTransition) {
      runWithViewTransition(applyDom);
    } else {
      applyDom();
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
      useViewTransition: true,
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
    });
  });
}
