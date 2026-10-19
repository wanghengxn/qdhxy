import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const url = process.env.URL || 'http://localhost:4321/';
const width = Number(process.env.W || 1440);
const height = Number(process.env.H || 900);
const prefix = process.env.PREFIX || `s${width}`;
const outDir = '/tmp/qdhxy-shots';
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' });
const context = await browser.newContext({
  viewport: { width, height },
  deviceScaleFactor: 1,
  locale: 'zh-CN',
});
const page = await context.newPage();
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

await page.evaluate(async () => {
  const step = Math.round(window.innerHeight * 0.7);
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 80));
  }
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
  window.scrollTo(0, 0);
});
await page.waitForTimeout(1000);

const sections = [
  ['hero', '.hero'],
  ['services', '.services'],
  ['method', '.method'],
  ['capability', '.capability'],
  ['cases', '.cases'],
  ['insights', '.insights'],
  ['faq', '.faq'],
  ['final', '.final-cta'],
  ['footer', '.footer'],
];

const docHeight = await page.evaluate(() => document.documentElement.scrollHeight);
let i = 0;
for (const [name, selector] of sections) {
  const box = await page.locator(selector).first().boundingBox();
  if (!box) continue;
  const maxChunk = 1500;
  let offset = 0;
  let part = 1;
  while (offset < box.height) {
    const h = Math.min(maxChunk, box.height - offset);
    await page.screenshot({
      path: `${outDir}/${prefix}-${String(i).padStart(2, '0')}-${name}-${part}.png`,
      fullPage: true,
      animations: 'disabled',
      clip: {
        x: 0,
        y: Math.min(box.y + offset, docHeight - 10),
        width,
        height: Math.min(h, docHeight - (box.y + offset)),
      },
    });
    offset += h;
    part += 1;
    if (part > 4) break;
  }
  i += 1;
}

await browser.close();
console.log('done');
