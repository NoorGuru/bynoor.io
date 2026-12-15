import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const browser = await chromium.launch();
for (const width of [390, 1280]) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
  const tabs = page.locator('[data-wizard-tab]');
  for (let i = 0; i < 5; i++) {
    await tabs.nth(i).click();
    const r = await new AxeBuilder({ page }).include('.projects__featured--wizard').withTags(['wcag2a', 'wcag2aa']).analyze();
    for (const v of r.violations) console.log(width, i, v.id, v.nodes.length, v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | '));
  }
  await page.close();
}
await browser.close();
console.log('axe done');
