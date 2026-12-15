import { chromium } from '@playwright/test';

const browser = await chromium.launch();
const hide = '.header,.scroll-progress,astro-dev-toolbar{display:none!important}[data-animate]{opacity:1!important;transform:none!important}';

const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.addStyleTag({ content: hide });
const el = page.locator('.wizard-console');
await el.scrollIntoViewIfNeeded();
await page.locator('#wizard-tab-v1-v2').click();
await page.waitForTimeout(180);
await el.screenshot({ path: '.taste-skill/after/motion-mid.png' });

const rctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', deviceScaleFactor: 2 });
const rpage = await rctx.newPage();
await rpage.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await rpage.addStyleTag({ content: hide });
await rpage.locator('#wizard-tab-v4').click();
await rpage.locator('.wizard-console').screenshot({ path: '.taste-skill/after/reduced-v4.png' });
await rpage.locator('#wizard-subtab-tools-hooks').click();
await rpage.locator('.wizard-tools__strip').screenshot({ path: '.taste-skill/after/reduced-strip.png' });
await browser.close();
console.log('ok');
