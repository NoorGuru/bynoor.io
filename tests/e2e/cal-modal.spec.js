import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const STUB_EMBED_JS = `
(function() {
  function runQueue(q, state) {
    if (!Array.isArray(q)) return;
    for (var i = 0; i < q.length; i++) {
      var args = q[i];
      var method = args[0];
      if (method === 'on' && args[1] && args[1].action) {
        state.listeners[args[1].action] = state.listeners[args[1].action] || [];
        state.listeners[args[1].action].push(args[1].callback);
      } else if (method === 'inline' && args[1]) {
        var el = typeof args[1].elementOrSelector === 'string'
          ? document.querySelector(args[1].elementOrSelector)
          : args[1].elementOrSelector;
        if (el) {
          el.innerHTML = '<div data-stub-cal-booker style="min-height:420px;padding:16px;background:#fbfbfa;color:#2a2621;border-radius:12px;"><h3>Mohammad Noor</h3><button type="button" data-stub-select-event style="min-height:44px;min-width:44px;padding:10px 16px;background:#ffffff;color:#1a1714;border:1px solid #d0cbc2;border-radius:10px;cursor:pointer;font-weight:600;">30 min meeting</button><p>Cal.com stub inline booker (' + args[1].calLink + ')</p></div>';
          var selectBtn = el.querySelector('[data-stub-select-event]');
          if (selectBtn) {
            selectBtn.addEventListener('click', function() {
              (state.listeners.eventTypeSelected || []).forEach(function(cb) {
                cb({ detail: { type: 'eventTypeSelected', namespace: state.ns, data: { eventType: { title: '30 min meeting', slug: '30min' } } } });
              });
              (state.listeners.navigatedToBooker || []).forEach(function(cb) {
                cb({ detail: { type: 'navigatedToBooker', namespace: state.ns, data: {} } });
              });
            });
          }
        }
        setTimeout(function() {
          var cbs = state.listeners.linkReady || [];
          cbs.forEach(function(cb) {
            cb({ detail: { type: 'linkReady', namespace: state.ns, data: {} } });
          });
        }, 20);
      }
    }
  }

  var Cal = window.Cal;
  if (!Cal) return;
  var states = {};
  var globalQ = (Cal.q || []).slice();
  Cal.q = [];

  for (var i = 0; i < globalQ.length; i++) {
    var item = globalQ[i];
    if (item[0] === 'init' && typeof item[1] === 'string') {
      var nsName = item[1];
      states[nsName] = states[nsName] || { ns: nsName, listeners: {} };
    }
  }

  Object.keys(Cal.ns || {}).forEach(function(nsName) {
    var nsObj = Cal.ns[nsName];
    var state = states[nsName] = states[nsName] || { ns: nsName, listeners: {} };
    var pending = (nsObj.q || []).slice();
    nsObj.q = [];
    Cal.ns[nsName] = function(method, arg) {
      runQueue([[method, arg]], state);
    };
    runQueue(pending, state);
  });

  window.Cal = function(method, a, b) {
    if (method === 'init' && typeof a === 'string') {
      var state = states[a] = states[a] || { ns: a, listeners: {} };
      Cal.ns[a] = function(m, arg) {
        runQueue([[m, arg]], state);
      };
    }
  };
  window.Cal.ns = Cal.ns;
  window.Cal.loaded = true;
  window.Cal.instance = {};
})();
`;

async function stubCalScript(page, { fail = false } = {}) {
  await page.route('https://app.cal.com/embed/embed.js*', async (route) => {
    if (fail) {
      await route.abort('failed');
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: STUB_EMBED_JS,
    });
  });
}

test('Cal.com booking modal opens from every main CTA without navigating away and includes Open in new tab', async ({ page }) => {
  await stubCalScript(page);
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(800);

  const modal = page.locator('#cal-booking-modal');
  const externalBtn = modal.locator('.cal-modal__external');

  const triggers = [
    page.locator('#hero a[href="https://cal.com/mohammad-noor"]'),
    page.locator('.header a.nav__cta[href="https://cal.com/mohammad-noor"]'),
    page.locator('#work-with-me a.workwith__cta[href="https://cal.com/mohammad-noor"]'),
    page.locator('footer a.footer__cta[href="https://cal.com/mohammad-noor"]'),
  ];

  for (const trigger of triggers) {
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();

    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('open', '');
    await expect(modal).toHaveAttribute('data-cal-state', 'ready');
    await expect(page).toHaveURL(/\/$/);

    await expect(externalBtn).toBeVisible();
    await expect(externalBtn).toHaveAttribute('href', 'https://cal.com/mohammad-noor');
    await expect(externalBtn).toHaveAttribute('target', '_blank');
    await expect(externalBtn).toHaveAttribute('rel', 'noopener noreferrer');

    await modal.locator('[data-cal-close]').click();
    await expect(modal).not.toBeVisible();
  }
});

test('Cal.com booking modal opens on standalone /connect/ page and closes via Escape and backdrop click', async ({ page }) => {
  await stubCalScript(page);
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/connect/');
  await page.waitForLoadState('domcontentloaded');

  const modal = page.locator('#cal-booking-modal');
  const cta = page.locator('#work-with-me a.workwith__cta[href="https://cal.com/mohammad-noor"]');

  // Open and close via Escape
  await cta.click();
  await expect(modal).toBeVisible();
  await expect(modal).toHaveAttribute('data-cal-state', 'ready');
  await page.keyboard.press('Escape');
  await expect(modal).not.toBeVisible();
  await expect(cta).toBeFocused();

  // Open and close via backdrop click
  await cta.click();
  await expect(modal).toBeVisible();
  await page.mouse.click(8, 8);
  await expect(modal).not.toBeVisible();
});

test('Cal.com booking modal shows graceful fallback when script fails to load', async ({ page }) => {
  await stubCalScript(page, { fail: true });
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');

  await page.locator('#hero a[href="https://cal.com/mohammad-noor"]').click();

  const modal = page.locator('#cal-booking-modal');
  await expect(modal).toBeVisible();
  await expect(modal).toHaveAttribute('data-cal-state', 'error');

  const fallback = modal.locator('[data-cal-fallback]');
  await expect(fallback).toBeVisible();
  await expect(fallback.locator('.cal-modal__fallback-primary')).toHaveAttribute(
    'href',
    'https://cal.com/mohammad-noor'
  );
  await expect(fallback.locator('[data-cal-retry]')).toBeVisible();
});

test('Cal.com booking modal passes WCAG 2.1 AA with color-contrast and 44px tap targets on desktop and mobile', async ({ page }) => {
  await stubCalScript(page);

  for (const vp of [
    { width: 1200, height: 900 },
    { width: 375, height: 667 },
  ]) {
    await page.setViewportSize(vp);
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(800);

    await page.locator('#hero a[href="https://cal.com/mohammad-noor"]').click();
    const modal = page.locator('#cal-booking-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toHaveAttribute('data-cal-state', 'ready');
    await expect(modal.locator('[data-cal-skeleton]')).toBeHidden();
    await page.waitForTimeout(300);

    // No horizontal overflow
    const overflow = await page.evaluate(() => {
      const shell = document.querySelector('#cal-booking-modal .cal-modal__shell');
      return {
        doc: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        shell: shell ? shell.scrollWidth > shell.clientWidth : false,
      };
    });
    expect(overflow).toEqual({ doc: false, shell: false });

    // Tap target >= 44x44px on mobile
    if (vp.width <= 375) {
      const tooSmall = await page.evaluate(() => {
        const modalEl = document.getElementById('cal-booking-modal');
        const controls = modalEl.querySelectorAll('a, button');
        const failures = [];
        for (const el of controls) {
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden') continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 && rect.height === 0) continue;
          if (rect.width < 44 || rect.height < 44) {
            failures.push({
              text: el.textContent?.trim() || el.getAttribute('aria-label'),
              width: Math.round(rect.width),
              height: Math.round(rect.height),
            });
          }
        }
        return failures;
      });
      expect(tooSmall).toEqual([]);
    }

    // Axe WCAG 2.1 AA check with color-contrast enabled
    const results = await new AxeBuilder({ page })
      .include('#cal-booking-modal')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const violations = results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.length,
    }));
    expect(
      violations,
      `Axe violations in #cal-booking-modal at ${vp.width}px: ${JSON.stringify(violations, null, 2)}`
    ).toHaveLength(0);

    // Drill into an event type and verify contextual Back button + mobile/desktop checks
    const backBtn = modal.locator('[data-cal-back]');
    await expect(backBtn).toBeHidden();
    await modal.locator('[data-stub-select-event]').click();
    await expect(modal).toHaveAttribute('data-cal-view', 'event');
    await expect(backBtn).toBeVisible();
    await expect(modal.locator('.cal-modal__external')).toHaveAttribute(
      'href',
      'https://cal.com/mohammad-noor/30min'
    );

    if (vp.width <= 375) {
      const eventOverflow = await page.evaluate(() => {
        const shell = document.querySelector('#cal-booking-modal .cal-modal__shell');
        return {
          doc: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          shell: shell ? shell.scrollWidth > shell.clientWidth : false,
        };
      });
      expect(eventOverflow).toEqual({ doc: false, shell: false });

      const backBox = await backBtn.boundingBox();
      expect(backBox.width).toBeGreaterThanOrEqual(44);
      expect(backBox.height).toBeGreaterThanOrEqual(44);
    }

    const eventAxe = await new AxeBuilder({ page })
      .include('#cal-booking-modal')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(eventAxe.violations).toHaveLength(0);

    await backBtn.click();
    await expect(modal).toHaveAttribute('data-cal-view', 'profile');
    await expect(backBtn).toBeHidden();
    await expect(modal).toHaveAttribute('data-cal-state', 'ready');
    await expect(modal.locator('[data-cal-url-label]')).toHaveText('cal.com/mohammad-noor');
    await expect(modal.locator('.cal-modal__external')).toHaveAttribute(
      'href',
      'https://cal.com/mohammad-noor'
    );

    await modal.locator('[data-cal-close]').click();
    await expect(modal).not.toBeVisible();
  }
});
