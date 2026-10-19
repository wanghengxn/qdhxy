import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const base = process.env.BASE || 'http://localhost:4330';
const outDir = process.env.OUT || '/tmp/qdhxy-fixcheck';
mkdirSync(outDir, { recursive: true });

const shots = [
  { path: '/', viewport: 'mobile', selector: '#capability', name: 'home-capability' },
  { path: '/services/programmatic-seo/', viewport: 'mobile', selector: '.intent', name: 'pseo-intent' },
  { path: '/services/programmatic-seo/', viewport: 'mobile', selector: '.operations', name: 'pseo-gates' },
  { path: '/services/', viewport: 'mobile', selector: '.comparison', name: 'services-comparison' },
  { path: '/services/geo/', viewport: 'mobile', selector: '.compare-section', name: 'geo-compare' },
  { path: '/services/geo/', viewport: 'mobile', selector: '.monitoring', name: 'geo-monitoring' },
  { path: '/services/website-development/', viewport: 'mobile', selector: '.page-hero', name: 'webdev-hero' },
  { path: '/services/website-development/', viewport: 'mobile', selector: '.design', name: 'webdev-design' },
  { path: '/services/website-development/', viewport: 'mobile', selector: '.performance', name: 'webdev-performance' },
  { path: '/services/website-development/', viewport: 'desktop', selector: '.page-hero', name: 'webdev-hero' },
  { path: '/services/website-development/', viewport: 'desktop', selector: '.design', name: 'webdev-design' },
  { path: '/contact/', viewport: 'desktop', selector: '.contact-form', name: 'contact-form' },
  { path: '/contact/', viewport: 'mobile', selector: '.contact-layout', name: 'contact-layout' },
];

const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 375, height: 812 },
};

const browser = await chromium.launch({ channel: 'chrome' });

for (const viewportName of ['mobile', 'desktop']) {
  const context = await browser.newContext({
    viewport: viewports[viewportName],
    deviceScaleFactor: 1,
    locale: 'zh-CN',
  });
  const page = await context.newPage();

  for (const shot of shots.filter((s) => s.viewport === viewportName)) {
    await page.goto(new URL(shot.path, base).toString(), {
      waitUntil: 'networkidle',
    });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      document
        .querySelectorAll('.reveal')
        .forEach((el) => el.classList.add('is-in'));
    });
    await page.waitForTimeout(250);

    if (shot.name === 'contact-form' || shot.name === 'contact-layout') {
      const box = await page.locator('.field--honeypot').boundingBox();
      const visible = await page.locator('.field--honeypot').isVisible();
      console.log(
        `honeypot: visible=${visible} box=${box ? `${Math.round(box.width)}x${Math.round(box.height)}` : 'none'}`
      );
    }

    await page.locator(shot.selector).screenshot({
      path: `${outDir}/${shot.name}-${viewportName}.png`,
      animations: 'disabled',
    });
    console.log(`${shot.name}-${viewportName} ok`);
  }

  await context.close();
}

await browser.close();
