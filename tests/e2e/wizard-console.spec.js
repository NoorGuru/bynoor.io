import { test, expect } from '@playwright/test';

test.describe('The Wizard evolution console', () => {
  test('supports keyboard navigation, stepper controls, and v5 subtabs', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(800);

    const consoleEl = page.locator('[data-wizard-console]');
    await consoleEl.scrollIntoViewIfNeeded();

    const activeTab = consoleEl.locator('[data-wizard-tab][aria-selected="true"]');
    await expect(activeTab).toHaveId('wizard-tab-v5');

    // Keyboard navigation on outer era tablist
    await activeTab.focus();
    await page.keyboard.press('ArrowRight');
    await expect(consoleEl.locator('#wizard-tab-beyond')).toHaveAttribute('aria-selected', 'true');
    await expect(consoleEl.locator('#wizard-panel-beyond')).toBeVisible();

    await page.keyboard.press('Home');
    await expect(consoleEl.locator('#wizard-tab-v1-v2')).toHaveAttribute('aria-selected', 'true');
    await expect(consoleEl.locator('#wizard-panel-v1-v2')).toBeVisible();

    await page.keyboard.press('End');
    await expect(consoleEl.locator('#wizard-tab-beyond')).toHaveAttribute('aria-selected', 'true');

    // Previous button navigates back to v5
    await consoleEl.locator('[data-wizard-prev]').click();
    await expect(consoleEl.locator('#wizard-tab-v5')).toHaveAttribute('aria-selected', 'true');
    await expect(consoleEl.locator('#wizard-panel-v5')).toBeVisible();

    // v5 subtabs switch cleanly
    const subtabTools = consoleEl.locator('#wizard-subtab-tools-hooks');
    await subtabTools.click();
    await expect(subtabTools).toHaveAttribute('aria-selected', 'true');
    await expect(consoleEl.locator('#wizard-subpanel-tools-hooks')).toBeVisible();
  });

  test('supports touch swipe across eras on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(800);

    const swipeEl = page.locator('[data-wizard-swipe]');
    await swipeEl.scrollIntoViewIfNeeded();

    // Dispatch deliberate horizontal touch pointer events on [data-wizard-swipe]
    await swipeEl.evaluate((el) => {
      const mk = (type, x, y) => {
        const ev = new Event(type, { bubbles: true });
        Object.assign(ev, { clientX: x, clientY: y, pointerType: 'touch' });
        return ev;
      };
      el.dispatchEvent(mk('pointerdown', 280, 200));
      el.dispatchEvent(mk('pointerup', 120, 205));
    });

    await expect(page.locator('#wizard-tab-beyond')).toHaveAttribute('aria-selected', 'true');
  });

  test('renders wizard skills without horizontal side-scroll overflow on 390px mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(800);

    const skills = page.locator('.wizard-skills');
    await skills.scrollIntoViewIfNeeded();
    await expect(skills).toBeVisible();

    const metrics = await skills.evaluate((el) => {
      const items = Array.from(el.querySelectorAll('.wizard-skills__item'));
      return {
        scrollWidth: el.scrollWidth,
        clientWidth: el.clientWidth,
        docOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        clippedItems: items.filter((item) => {
          const r = item.getBoundingClientRect();
          return r.right > window.innerWidth + 1 || r.left < -1;
        }).length,
      };
    });

    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);
    expect(metrics.docOverflow).toBe(false);
    expect(metrics.clippedItems).toBe(0);
  });
});
