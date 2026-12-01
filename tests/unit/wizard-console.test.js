import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { initWizardConsole } from '../../src/scripts/wizard-console.js';

const CONSOLE_HTML = `
  <div class="wizard-console" data-wizard-console>
    <span data-wizard-counter>Era 4 of 5 · Oct–Nov 2026</span>
    <button type="button" data-wizard-prev>Previous</button>
    <button type="button" data-wizard-next>Next</button>
    <div class="wizard-console__tabs" role="tablist" aria-label="Evolution">
      <button type="button" class="wizard-console__tab is-passed" role="tab" id="t-0" aria-controls="p-0" aria-selected="false" tabindex="-1" data-wizard-tab data-period="Mid 2025">v1–v2</button>
      <button type="button" class="wizard-console__tab is-passed" role="tab" id="t-1" aria-controls="p-1" aria-selected="false" tabindex="-1" data-wizard-tab data-period="Dec 2025">v3</button>
      <button type="button" class="wizard-console__tab is-passed" role="tab" id="t-2" aria-controls="p-2" aria-selected="false" tabindex="-1" data-wizard-tab data-period="Feb 2026">v4</button>
      <button type="button" class="wizard-console__tab is-active" role="tab" id="t-3" aria-controls="p-3" aria-selected="true" tabindex="0" data-wizard-tab data-period="Oct–Nov 2026">v5</button>
      <button type="button" class="wizard-console__tab" role="tab" id="t-4" aria-controls="p-4" aria-selected="false" tabindex="-1" data-wizard-tab data-period="Beyond upgrades">Next</button>
    </div>
    <div class="wizard-console__panels" data-wizard-swipe>
      <div class="wizard-console__panel" role="tabpanel" id="p-0" aria-labelledby="t-0" hidden data-wizard-panel>Panel 0</div>
      <div class="wizard-console__panel" role="tabpanel" id="p-1" aria-labelledby="t-1" hidden data-wizard-panel>Panel 1</div>
      <div class="wizard-console__panel" role="tabpanel" id="p-2" aria-labelledby="t-2" hidden data-wizard-panel>Panel 2</div>
      <div class="wizard-console__panel" role="tabpanel" id="p-3" aria-labelledby="t-3" data-wizard-panel>
        Panel 3
        <div class="wizard-deepdive" data-wizard-subtabs>
          <div class="wizard-deepdive__tabs" role="tablist" aria-label="v5 architecture deep dive">
            <button type="button" class="wizard-deepdive__tab is-active" role="tab" id="st-0" aria-controls="sp-0" aria-selected="true" tabindex="0" data-wizard-subtab>4 Skills</button>
            <button type="button" class="wizard-deepdive__tab" role="tab" id="st-1" aria-controls="sp-1" aria-selected="false" tabindex="-1" data-wizard-subtab>17 Tools & 3 Hooks</button>
            <button type="button" class="wizard-deepdive__tab" role="tab" id="st-2" aria-controls="sp-2" aria-selected="false" tabindex="-1" data-wizard-subtab>Knowledge & Guardrails</button>
            <button type="button" class="wizard-deepdive__tab" role="tab" id="st-3" aria-controls="sp-3" aria-selected="false" tabindex="-1" data-wizard-subtab>4-Layer Testing</button>
          </div>
          <div class="wizard-deepdive__panels">
            <div class="wizard-deepdive__panel" role="tabpanel" id="sp-0" aria-labelledby="st-0" data-wizard-subpanel>Subpanel 0</div>
            <div class="wizard-deepdive__panel" role="tabpanel" id="sp-1" aria-labelledby="st-1" hidden data-wizard-subpanel>Subpanel 1</div>
            <div class="wizard-deepdive__panel" role="tabpanel" id="sp-2" aria-labelledby="st-2" hidden data-wizard-subpanel>Subpanel 2</div>
            <div class="wizard-deepdive__panel" role="tabpanel" id="sp-3" aria-labelledby="st-3" hidden data-wizard-subpanel>Subpanel 3</div>
          </div>
        </div>
      </div>
      <div class="wizard-console__panel" role="tabpanel" id="p-4" aria-labelledby="t-4" hidden data-wizard-panel>Panel 4</div>
    </div>
  </div>
`;

describe('wizard console', () => {
  beforeEach(() => {
    delete document.startViewTransition;
    document.documentElement.classList.remove('wizard-vt-active');
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn(),
      }))
    );
    document.body.innerHTML = CONSOLE_HTML;
    initWizardConsole();
  });

  afterEach(() => {
    delete document.startViewTransition;
    document.documentElement.classList.remove('wizard-vt-active');
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('starts with v5 active and other panels hidden', () => {
    const tabs = document.querySelectorAll('[data-wizard-tab]');
    const panels = document.querySelectorAll('[data-wizard-panel]');

    expect(tabs[3].getAttribute('aria-selected')).toBe('true');
    expect(tabs[3].getAttribute('tabindex')).toBe('0');
    expect(panels[3].hidden).toBe(false);

    [0, 1, 2, 4].forEach((idx) => {
      expect(tabs[idx].getAttribute('aria-selected')).toBe('false');
      expect(tabs[idx].getAttribute('tabindex')).toBe('-1');
      expect(panels[idx].hidden).toBe(true);
    });
  });

  it('switches tabs, panels, stepped rail, direction, and counter on click', () => {
    const tabs = document.querySelectorAll('[data-wizard-tab]');
    const panels = document.querySelectorAll('[data-wizard-panel]');
    const consoleEl = document.querySelector('[data-wizard-console]');
    const counter = document.querySelector('[data-wizard-counter]');

    tabs[0].click();

    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
    expect(tabs[0].classList.contains('is-active')).toBe(true);
    expect(panels[0].hidden).toBe(false);

    expect(tabs[3].getAttribute('aria-selected')).toBe('false');
    expect(tabs[3].getAttribute('tabindex')).toBe('-1');
    expect(tabs[3].classList.contains('is-active')).toBe(false);
    expect(panels[3].hidden).toBe(true);

    tabs.forEach((tab) => expect(tab.classList.contains('is-passed')).toBe(false));
    expect(consoleEl.dataset.direction).toBe('back');
    expect(counter.textContent).toBe('Era 1 of 5 · Mid 2025');

    tabs[2].click();
    expect(tabs[0].classList.contains('is-passed')).toBe(true);
    expect(tabs[1].classList.contains('is-passed')).toBe(true);
    expect(tabs[2].classList.contains('is-passed')).toBe(false);
    expect(consoleEl.dataset.direction).toBe('forward');
  });

  it('steps through eras with previous and next buttons and wraps around', () => {
    const tabs = document.querySelectorAll('[data-wizard-tab]');
    const panels = document.querySelectorAll('[data-wizard-panel]');
    const prevBtn = document.querySelector('[data-wizard-prev]');
    const nextBtn = document.querySelector('[data-wizard-next]');
    const consoleEl = document.querySelector('[data-wizard-console]');
    const counter = document.querySelector('[data-wizard-counter]');

    nextBtn.click();
    expect(tabs[4].getAttribute('aria-selected')).toBe('true');
    expect(panels[4].hidden).toBe(false);
    expect(counter.textContent).toBe('Era 5 of 5 · Beyond upgrades');

    // Wrap forward from last to first still reads as moving forward
    nextBtn.click();
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(consoleEl.dataset.direction).toBe('forward');
    expect(counter.textContent).toBe('Era 1 of 5 · Mid 2025');

    // Wrap backward from first to last
    prevBtn.click();
    expect(tabs[4].getAttribute('aria-selected')).toBe('true');
    expect(consoleEl.dataset.direction).toBe('back');
    expect(counter.textContent).toBe('Era 5 of 5 · Beyond upgrades');
  });

  it('steps eras on a horizontal touch swipe and ignores vertical scrolls and mouse drags', () => {
    const tabs = document.querySelectorAll('[data-wizard-tab]');
    const swipeEl = document.querySelector('[data-wizard-swipe]');
    const pointer = (type, x, y, pointerType = 'touch') => {
      const event = new Event(type, { bubbles: true });
      Object.assign(event, { clientX: x, clientY: y, pointerType });
      swipeEl.dispatchEvent(event);
    };

    pointer('pointerdown', 200, 100);
    pointer('pointerup', 100, 110);
    expect(tabs[4].getAttribute('aria-selected')).toBe('true');

    pointer('pointerdown', 100, 100);
    pointer('pointerup', 200, 95);
    expect(tabs[3].getAttribute('aria-selected')).toBe('true');

    pointer('pointerdown', 200, 100);
    pointer('pointerup', 150, 260);
    expect(tabs[3].getAttribute('aria-selected')).toBe('true');

    pointer('pointerdown', 200, 100, 'mouse');
    pointer('pointerup', 50, 100, 'mouse');
    expect(tabs[3].getAttribute('aria-selected')).toBe('true');
  });

  it('supports ArrowRight, ArrowLeft, Home, and End keyboard navigation on outer tabs', () => {
    const tabs = document.querySelectorAll('[data-wizard-tab]');
    const panels = document.querySelectorAll('[data-wizard-panel]');
    const tablist = document.querySelector('.wizard-console__tabs');

    tabs[3].focus();

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(tabs[4].getAttribute('aria-selected')).toBe('true');
    expect(panels[4].hidden).toBe(false);
    expect(document.activeElement).toBe(tabs[4]);

    // Wraps from last to first
    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[0]);

    // Wraps from first to last
    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    expect(tabs[4].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[4]);

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[0]);

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    expect(tabs[4].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[4]);
  });

  it('switches nested v5 subtabs via click and keyboard without affecting outer era tab', () => {
    const outerTabs = document.querySelectorAll('[data-wizard-tab]');
    const subTablist = document.querySelector('.wizard-deepdive__tabs');
    const subTabs = document.querySelectorAll('[data-wizard-subtab]');
    const subPanels = document.querySelectorAll('[data-wizard-subpanel]');

    expect(subTabs[0].getAttribute('aria-selected')).toBe('true');
    expect(subPanels[0].hidden).toBe(false);

    subTabs[2].click();
    expect(subTabs[2].getAttribute('aria-selected')).toBe('true');
    expect(subPanels[2].hidden).toBe(false);
    expect(subPanels[0].hidden).toBe(true);
    expect(outerTabs[3].getAttribute('aria-selected')).toBe('true');

    subTabs[2].focus();
    subTablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(subTabs[3].getAttribute('aria-selected')).toBe('true');
    expect(subPanels[3].hidden).toBe(false);
    expect(document.activeElement).toBe(subTabs[3]);
    expect(outerTabs[3].getAttribute('aria-selected')).toBe('true');

    subTablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    expect(subTabs[0].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(subTabs[0]);

    subTablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    expect(subTabs[3].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(subTabs[3]);
    expect(outerTabs[3].getAttribute('aria-selected')).toBe('true');
  });

  it('crossfades era panels in place and does not snapshot the document', async () => {
    const startViewTransition = vi.fn();
    document.startViewTransition = startViewTransition;

    const pending = [];
    HTMLElement.prototype.animate = function animate() {
      let resolve;
      const finished = new Promise((res) => {
        resolve = res;
      });
      const animation = { finished, cancel: vi.fn() };
      pending.push({ el: this, resolve, animation });
      return animation;
    };

    try {
      const tabs = document.querySelectorAll('[data-wizard-tab]');
      const panels = document.querySelectorAll('[data-wizard-panel]');
      const consoleEl = document.querySelector('[data-wizard-console]');

      tabs[0].click();

      expect(startViewTransition).not.toHaveBeenCalled();
      expect(document.documentElement.classList.contains('wizard-vt-active')).toBe(false);
      expect(consoleEl.dataset.switched).toBe('true');
      expect(tabs[0].getAttribute('aria-selected')).toBe('true');
      expect(panels[0].hidden).toBe(false);
      expect(panels[3].hidden).toBe(false);
      expect(panels[3].getAttribute('aria-hidden')).toBe('true');
      expect(panels[3].inert).toBe(true);

      const started = pending.length;
      expect(started).toBeGreaterThanOrEqual(2);
      tabs[0].click();
      expect(pending).toHaveLength(started);

      pending.forEach(({ resolve }) => resolve());
      await Promise.resolve();
      await Promise.resolve();

      expect(panels[3].hidden).toBe(true);
      expect(panels[0].hidden).toBe(false);
      expect(panels[0].getAttribute('aria-hidden')).toBeNull();
    } finally {
      delete HTMLElement.prototype.animate;
    }
  });

  it('swaps eras immediately when prefers-reduced-motion: reduce is active', () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({
        matches: true,
        addEventListener: vi.fn(),
      }))
    );
    const startViewTransition = vi.fn();
    document.startViewTransition = startViewTransition;
    HTMLElement.prototype.animate = vi.fn();

    try {
      const tabs = document.querySelectorAll('[data-wizard-tab]');
      const panels = document.querySelectorAll('[data-wizard-panel]');

      tabs[1].click();

      expect(startViewTransition).not.toHaveBeenCalled();
      expect(HTMLElement.prototype.animate).not.toHaveBeenCalled();
      expect(document.documentElement.classList.contains('wizard-vt-active')).toBe(false);
      expect(tabs[1].getAttribute('aria-selected')).toBe('true');
      expect(panels[1].hidden).toBe(false);
      expect(panels[3].hidden).toBe(true);
    } finally {
      delete HTMLElement.prototype.animate;
    }
  });
});
