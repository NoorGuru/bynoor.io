/**
 * Binds accessible click + arrow/Home/End keyboard switching for a tablist/tabpanel pair.
 */
function bindTabGroup({
  tablist,
  tabs,
  panels,
  stopKeyPropagation = false,
  onActivate,
}) {
  if (!tablist || tabs.length === 0 || tabs.length !== panels.length) {
    return;
  }

  function activate(index, { focus = false } = {}) {
    const targetIndex = ((index % tabs.length) + tabs.length) % tabs.length;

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

/**
 * Interactive Evolution Console for The Wizard flagship card.
 * Manages accessible ARIA tabs, panels, progress rail, stepper buttons,
 * nested v5 architecture subtabs, and keyboard navigation.
 */
export function initWizardConsole(root = document) {
  const consoles = root.querySelectorAll('[data-wizard-console]');

  consoles.forEach((consoleEl) => {
    const tablist = consoleEl.querySelector('.wizard-console__tabs[role="tablist"]') ||
      consoleEl.querySelector('[role="tablist"]');
    const tabs = Array.from(consoleEl.querySelectorAll('[data-wizard-tab]'));
    const panels = Array.from(consoleEl.querySelectorAll('[data-wizard-panel]'));
    const railFill = consoleEl.querySelector('[data-wizard-rail-fill]');
    const counter = consoleEl.querySelector('[data-wizard-counter]');
    const prevBtn = consoleEl.querySelector('[data-wizard-prev]');
    const nextBtn = consoleEl.querySelector('[data-wizard-next]');

    let activeIndex = Math.max(
      0,
      tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true')
    );

    const activateEra = bindTabGroup({
      tablist,
      tabs,
      panels,
      onActivate(targetIndex, activeTab) {
        activeIndex = targetIndex;

        if (railFill) {
          railFill.style.transform = `scaleX(${(targetIndex + 1) / tabs.length})`;
        }

        if (counter) {
          const period = activeTab.dataset.period || '';
          counter.textContent = period
            ? `Era ${targetIndex + 1} of ${tabs.length} · ${period}`
            : `Era ${targetIndex + 1} of ${tabs.length}`;
        }
      },
    });

    if (activateEra) {
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          activateEra(activeIndex - 1);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          activateEra(activeIndex + 1);
        });
      }
    }

    const subtabGroups = consoleEl.querySelectorAll('[data-wizard-subtabs]');
    subtabGroups.forEach((groupEl) => {
      bindTabGroup({
        tablist: groupEl.querySelector('[role="tablist"]'),
        tabs: Array.from(groupEl.querySelectorAll('[data-wizard-subtab]')),
        panels: Array.from(groupEl.querySelectorAll('[data-wizard-subpanel]')),
        stopKeyPropagation: true,
      });
    });
  });
}
