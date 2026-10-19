import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const base = process.env.BASE || 'http://localhost:4321';
const outDir = process.env.OUT || '/tmp/qdhxy-slices';
const sliceHeight = Number(process.env.SLICE || 1500);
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
    await page.waitForTimeout(400);

    const name =
      pagePath === '/'
        ? 'home'
        : pagePath.replace(/^\/|\/$/g, '').replaceAll('/', '-');
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight
    );
    const total = Math.ceil(height / sliceHeight);

    for (let i = 0; i < total; i += 1) {
      const y = i * sliceHeight;
      const h = Math.min(sliceHeight, height - y);
      await page.screenshot({
        path: `${outDir}/${name}-${viewport.name}-s${String(i + 1).padStart(2, '0')}.png`,
        fullPage: true,
        animations: 'disabled',
        clip: { x: 0, y, width: viewport.width, height: h },
      });
    }

    console.log(`${name}-${viewport.name}: ${total} slices (${height}px)`);
    await page.close();
  }

  await context.close();
}

await browser.close();
