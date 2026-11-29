import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({ page }) => {
  await page.goto('/#work-with-me');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(400);
});

test('the brief answers website, hiring, student, and language preference', async ({ page }) => {
  const section = page.locator('#work-with-me');
  await expect(section).toBeVisible();
  await expect(section.locator('[data-brief-title]')).toHaveText('A website');

  await section.locator('#brief-need').selectOption('hire');
  await expect(section.locator('[data-brief-title]')).toHaveText("Let's talk about the role");

  const book = section.locator('[data-brief-book]');
  await expect(book).toHaveAttribute('href', /cal\.com\/mohammad-noor\?notes=/);
  const href = await book.getAttribute('href');
  expect(decodeURIComponent(href)).toContain('a senior or staff engineer');

  await section.locator('[data-brief-lang="ar"]').click();
  await expect(section.locator('[data-brief-lang="ar"]')).toHaveAttribute('aria-pressed', 'true');
  const arHref = await book.getAttribute('href');
  expect(decodeURIComponent(arHref)).toContain('Arabic');

  await section.locator('#brief-role').selectOption('student');
  await section.locator('#brief-need').selectOption('coaching');
  await expect(section.locator('[data-brief-title]')).toHaveText('Start with what is free');
  await expect(section.locator('[data-brief-proof]')).toContainText('Code with Noor');
});

test('a path card updates the sentence and work order', async ({ page }) => {
  const section = page.locator('#work-with-me');
  await section.locator('[data-preset-offer="ai"]').click();
  await expect(section.locator('#brief-role')).toHaveValue('leader');
  await expect(section.locator('#brief-need')).toHaveValue('ai');
  await expect(section.locator('[data-brief-title]')).toHaveText('An AI system');
  await expect(section.locator('[data-brief-start]')).toContainText('prototype');
});

test('hiring strip button loads the hiring brief', async ({ page }) => {
  const section = page.locator('#work-with-me');
  await section.locator('.workwith__hiring-set').click();
  await expect(section.locator('#brief-role')).toHaveValue('hiring');
  await expect(section.locator('#brief-need')).toHaveValue('hire');
  await expect(section.locator('[data-brief-title]')).toHaveText("Let's talk about the role");
});

test('work with me passes full axe-core AA audit with color-contrast at 1200px and 375px', async ({ page }) => {
  for (const vp of [{ width: 1200, height: 900 }, { width: 375, height: 667 }]) {
    await page.setViewportSize(vp);
    await page.waitForTimeout(200);
    const results = await new AxeBuilder({ page })
      .include('#work-with-me')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const violations = results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.map((n) => n.html.slice(0, 120)),
    }));
    expect(violations, `Axe violations at ${vp.width}px: ${JSON.stringify(violations, null, 2)}`).toHaveLength(0);
  }
});
