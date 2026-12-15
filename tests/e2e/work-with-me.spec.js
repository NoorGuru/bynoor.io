import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('work with me section renders cleanly and passes WCAG AA with color-contrast at 1200px and 375px', async ({ page }) => {
  for (const vp of [
    { width: 1200, height: 900 },
    { width: 375, height: 667 },
  ]) {
    await page.setViewportSize(vp);
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1500);

    const section = page.locator('#work-with-me');
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await expect(section).toBeVisible();
    await expect(section.locator('.workwith__item')).toHaveCount(5);

    const results = await new AxeBuilder({ page })
      .include('#work-with-me')
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    const violations = results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.length,
    }));

    expect(violations, `Accessibility violations in #work-with-me at ${vp.width}px: ${JSON.stringify(violations, null, 2)}`).toHaveLength(0);
  }
});

test('email channel opens mailto directly without copy interception', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1500);

  const emailLink = page.locator('#work-with-me a.workwith__channel-link[href="mailto:moh.noor94@gmail.com"]');
  await emailLink.scrollIntoViewIfNeeded();
  await expect(emailLink).toBeVisible();
  await expect(emailLink).not.toHaveAttribute('data-copy-email');
  await expect(page.locator('#work-with-me [data-copy-email]')).toHaveCount(0);
});

test('all connect ways link navigates smoothly to #links', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('/');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1500);

  const connectJump = page.locator('#work-with-me a.workwith__channel-link[href="#links"]');
  await connectJump.scrollIntoViewIfNeeded();
  await connectJump.click();

  await expect(page).toHaveURL(/#links$/);
  await expect(page.locator('#links')).toBeInViewport();
});

test('standalone /connect page renders cleanly and passes WCAG AA at 1200px and 375px', async ({ page }) => {
  for (const vp of [
    { width: 1200, height: 900 },
    { width: 375, height: 667 },
  ]) {
    await page.setViewportSize(vp);
    await page.goto('/connect/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(800);

    const heading = page.locator('h1#workwith-heading');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText('Work with me');
    await expect(page.locator('.workwith__back[href="/"]')).toBeVisible();
    await expect(page.locator('#work-with-me .workwith__item')).toHaveCount(5);
    await expect(page.locator('#work-with-me .workwith__action')).toHaveCount(0);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    const violations = results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.length,
    }));

    expect(violations, `Accessibility violations on /connect/ at ${vp.width}px: ${JSON.stringify(violations, null, 2)}`).toHaveLength(0);
  }
});
