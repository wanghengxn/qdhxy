import { chromium } from 'playwright';
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: 'zh-CN' });
await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const info = await page.evaluate(() => {
  const rs = [...document.querySelectorAll('.reveal')].map(el => ({
    cls: el.className,
    top: Math.round(el.getBoundingClientRect().top + window.scrollY),
    height: Math.round(el.getBoundingClientRect().height),
    opacity: getComputedStyle(el).opacity,
  }));
  const sec = document.querySelector('.services');
  return { scrollH: document.documentElement.scrollHeight, secH: sec?.getBoundingClientRect().height, reveals: rs.slice(0, 12) };
});
console.log(JSON.stringify(info, null, 2));
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); }
});
await page.waitForTimeout(600);
const after = await page.evaluate(() => [...document.querySelectorAll('.reveal')].map(el => getComputedStyle(el).opacity));
console.log('after scroll opacities', after);
await page.screenshot({ path: '/tmp/qdhxy-shots/check-services.png', fullPage: false });
await browser.close();
