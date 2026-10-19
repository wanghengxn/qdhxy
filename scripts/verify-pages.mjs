import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const base = process.env.BASE || 'http://localhost:4321';
const outDir = process.env.OUT || '/tmp/qdhxy-shots';
mkdirSync(outDir, { recursive: true });

const pages = (process.env.PAGES ||
  '/,services/programmatic-seo/,insights/programmatic-seo-boundaries/,contact/')
  .split(',')
  .map((item) => item.trim())
  .filter(Boolean);

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 375, height: 812 },
];

const browser = await chromium.launch({ channel: 'chrome' });

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    locale: 'zh-CN',
  });

  for (const pagePath of pages) {
    const url = new URL(pagePath, base).toString();
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      document
        .querySelectorAll('.reveal')
        .forEach((el) => el.classList.add('is-in'));
    });
    await page.waitForTimeout(500);

    const name =
      pagePath === '/'
        ? 'home'
        : pagePath.replace(/^\/|\/$/g, '').replaceAll('/', '-');
    const file = `${outDir}/${name}-${viewport.name}.png`;
    await page.screenshot({ path: file, fullPage: true, animations: 'disabled' });
    console.log(file, await page.title());
    await page.close();
  }

  await context.close();
}

await browser.close();
