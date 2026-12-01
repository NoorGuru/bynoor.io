/**
 * Interactive Evolution Console for The Wizard flagship card.
 * Manages accessible ARIA tabs, panels, and keyboard navigation.
 */
export function initWizardConsole(root = document) {
  const consoles = root.querySelectorAll('[data-wizard-console]');

  consoles.forEach((consoleEl) => {
    const tablist = consoleEl.querySelector('[role="tablist"]');
    const tabs = Array.from(consoleEl.querySelectorAll('[data-wizard-tab]'));
    const panels = Array.from(consoleEl.querySelectorAll('[data-wizard-panel]'));

    if (!tablist || tabs.length === 0 || tabs.length !== panels.length) {
      return;
    }

    function activateTab(index, { focus = false } = {}) {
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

      tablist.style.setProperty('--wizard-step', String(targetIndex));

      if (focus) {
        tabs[targetIndex].focus();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        activateTab(index);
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
        activateTab(nextIndex, { focus: true });
      }
    });
  });
}
