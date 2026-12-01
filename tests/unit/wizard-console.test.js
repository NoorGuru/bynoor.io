import { describe, it, expect, beforeEach } from 'vitest';
import { initWizardConsole } from '../../src/scripts/wizard-console.js';

const CONSOLE_HTML = `
  <div class="wizard-console" data-wizard-console>
    <div class="wizard-console__tabs" role="tablist" aria-label="Evolution" style="--wizard-step: 3">
      <button type="button" class="wizard-console__tab" role="tab" id="t-0" aria-controls="p-0" aria-selected="false" tabindex="-1" data-wizard-tab>v1–v2</button>
      <button type="button" class="wizard-console__tab" role="tab" id="t-1" aria-controls="p-1" aria-selected="false" tabindex="-1" data-wizard-tab>v3</button>
      <button type="button" class="wizard-console__tab" role="tab" id="t-2" aria-controls="p-2" aria-selected="false" tabindex="-1" data-wizard-tab>v4</button>
      <button type="button" class="wizard-console__tab is-active" role="tab" id="t-3" aria-controls="p-3" aria-selected="true" tabindex="0" data-wizard-tab>v5</button>
      <button type="button" class="wizard-console__tab" role="tab" id="t-4" aria-controls="p-4" aria-selected="false" tabindex="-1" data-wizard-tab>v5.1</button>
      <button type="button" class="wizard-console__tab" role="tab" id="t-5" aria-controls="p-5" aria-selected="false" tabindex="-1" data-wizard-tab>Next</button>
    </div>
    <div class="wizard-console__panels">
      <div class="wizard-console__panel" role="tabpanel" id="p-0" aria-labelledby="t-0" hidden data-wizard-panel>Panel 0</div>
      <div class="wizard-console__panel" role="tabpanel" id="p-1" aria-labelledby="t-1" hidden data-wizard-panel>Panel 1</div>
      <div class="wizard-console__panel" role="tabpanel" id="p-2" aria-labelledby="t-2" hidden data-wizard-panel>Panel 2</div>
      <div class="wizard-console__panel" role="tabpanel" id="p-3" aria-labelledby="t-3" data-wizard-panel>Panel 3</div>
      <div class="wizard-console__panel" role="tabpanel" id="p-4" aria-labelledby="t-4" hidden data-wizard-panel>Panel 4</div>
      <div class="wizard-console__panel" role="tabpanel" id="p-5" aria-labelledby="t-5" hidden data-wizard-panel>Panel 5</div>
    </div>
  </div>
`;

describe('wizard console', () => {
  beforeEach(() => {
    document.body.innerHTML = CONSOLE_HTML;
    initWizardConsole();
  });

  it('starts with v5 active and other panels hidden', () => {
    const tabs = document.querySelectorAll('[data-wizard-tab]');
    const panels = document.querySelectorAll('[data-wizard-panel]');

    expect(tabs[3].getAttribute('aria-selected')).toBe('true');
    expect(tabs[3].getAttribute('tabindex')).toBe('0');
    expect(panels[3].hidden).toBe(false);

    [0, 1, 2, 4, 5].forEach((idx) => {
      expect(tabs[idx].getAttribute('aria-selected')).toBe('false');
      expect(tabs[idx].getAttribute('tabindex')).toBe('-1');
      expect(panels[idx].hidden).toBe(true);
    });
  });

  it('switches tabs and panels on click', () => {
    const tabs = document.querySelectorAll('[data-wizard-tab]');
    const panels = document.querySelectorAll('[data-wizard-panel]');
    const tablist = document.querySelector('[role="tablist"]');

    tabs[0].click();

    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
    expect(tabs[0].classList.contains('is-active')).toBe(true);
    expect(panels[0].hidden).toBe(false);

    expect(tabs[3].getAttribute('aria-selected')).toBe('false');
    expect(tabs[3].getAttribute('tabindex')).toBe('-1');
    expect(tabs[3].classList.contains('is-active')).toBe(false);
    expect(panels[3].hidden).toBe(true);

    expect(tablist.style.getPropertyValue('--wizard-step')).toBe('0');
  });

  it('supports ArrowRight, ArrowLeft, Home, and End keyboard navigation with wrap-around', () => {
    const tabs = document.querySelectorAll('[data-wizard-tab]');
    const panels = document.querySelectorAll('[data-wizard-panel]');
    const tablist = document.querySelector('[role="tablist"]');

    tabs[3].focus();

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(tabs[4].getAttribute('aria-selected')).toBe('true');
    expect(panels[4].hidden).toBe(false);
    expect(document.activeElement).toBe(tabs[4]);

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    expect(tabs[5].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[5]);

    // Wraps from last to first
    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[0]);

    // Wraps from first to last
    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    expect(tabs[5].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[5]);

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs[0]);
  });
});
