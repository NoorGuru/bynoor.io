import { chromium } from '@playwright/test';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.addStyleTag({ content: '[data-animate],[data-animate] *{opacity:1!important;transform:none!important}' });
await page.locator('#projects').screenshot({ path: '.taste-skill/before/desktop-projects.png' });
await page.locator('#hero').screenshot({ path: '.taste-skill/before/desktop-hero.png' });
await browser.close();
