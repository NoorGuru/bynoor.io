import { chromium } from '@playwright/test';

const out = process.argv[2] || '.taste-skill/before';
const url = process.env.URL || 'http://localhost:4321/';
const browser = await chromium.launch();

for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: name === 'mobile' ? 2 : 1 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.addStyleTag({ content: '[data-animate]{opacity:1!important;transform:none!important} .header,.scroll-progress{display:none!important} astro-dev-toolbar{display:none!important}' });
  const el = page.locator('.projects__featured--wizard');
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await el.screenshot({ path: `${out}/${name}-wizard.png` });
  const tabs = page.locator('[data-wizard-tab]');
  const n = await tabs.count();
  for (let i = 0; i < n; i++) {
    await tabs.nth(i).click();
    await page.waitForTimeout(1200);
    await page.locator('.wizard-console').screenshot({ path: `${out}/${name}-era-${i}.png` });
  }
  await tabs.nth(0).click();
  await page.waitForTimeout(900);
  await el.screenshot({ path: `${out}/${name}-wizard-v1.png` });
  await tabs.nth(3).click();
  await page.waitForTimeout(900);
  const subtabs = page.locator('[data-wizard-subtab]');
  for (let i = 0; i < (await subtabs.count()); i++) {
    await subtabs.nth(i).click();
    await page.waitForTimeout(1000);
    const dd = page.locator('.wizard-deepdive');
    if (await dd.count()) await dd.screenshot({ path: `${out}/${name}-lens-${i}.png` });
  }
  await page.locator('.wizard-masthead').screenshot({ path: `${out}/${name}-masthead.png` });
  await page.close();
}
await browser.close();
console.log('ok', out);
