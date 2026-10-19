import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const out = path.resolve('public/og-image.png');
mkdirSync(path.dirname(out), { recursive: true });

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; }
  body {
    position: relative;
    overflow: hidden;
    background: #0b1020;
    color: #edf1f7;
    font-family: "Inter", "SF Pro Text", -apple-system, BlinkMacSystemFont,
      "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei",
      sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
    background-size: 120px 120px;
    -webkit-mask-image: linear-gradient(90deg, #000 0%, rgba(0, 0, 0, 0.4) 100%);
            mask-image: linear-gradient(90deg, #000 0%, rgba(0, 0, 0, 0.4) 100%);
  }
  .glow {
    position: absolute;
    width: 760px;
    height: 760px;
    right: -180px;
    top: -320px;
    background: radial-gradient(circle, rgba(85, 214, 210, 0.16), transparent 64%);
  }
  .glow-2 {
    position: absolute;
    width: 520px;
    height: 520px;
    left: -220px;
    bottom: -300px;
    background: radial-gradient(circle, rgba(139, 156, 255, 0.12), transparent 66%);
  }
  .frame {
    position: absolute;
    inset: 36px;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  .frame::before,
  .frame::after {
    content: "";
    position: absolute;
    width: 14px;
    height: 14px;
    border: 1px solid #55d6d2;
  }
  .frame::before { left: -1px; top: -1px; border-right: 0; border-bottom: 0; }
  .frame::after { right: -1px; bottom: -1px; border-left: 0; border-top: 0; }

  .top {
    position: absolute;
    left: 72px;
    right: 72px;
    top: 66px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand { display: flex; align-items: center; gap: 14px; }
  .brand svg { width: 34px; height: 34px; }
  .wordmark {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 0.26em;
    line-height: 1;
    color: #edf1f7;
  }
  .top-note {
    font-family: "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace;
    font-size: 11px;
    letter-spacing: 0.18em;
    color: #8693ab;
  }

  .main {
    position: absolute;
    left: 72px;
    top: 176px;
    width: 790px;
  }
  .eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    font-family: "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace;
    font-size: 11px;
    letter-spacing: 0.18em;
    color: #8693ab;
  }
  .eyebrow::before {
    content: "";
    width: 24px;
    height: 1px;
    background: #55d6d2;
    flex: none;
  }
  h1 {
    margin-top: 36px;
    font-size: 74px;
    font-weight: 500;
    line-height: 1.22;
    letter-spacing: -0.035em;
    color: #f3f6fb;
  }
  h1 .accent { color: #55d6d2; }
  .sub {
    margin-top: 32px;
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.04em;
    color: #b6c1d4;
  }
  .sub span {
    display: inline-block;
    margin: 0 12px;
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: #55d6d2;
    vertical-align: middle;
  }

  .rail {
    position: absolute;
    right: 72px;
    top: 240px;
    width: 228px;
    padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, 0.14);
  }
  .rail-label {
    font-family: "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace;
    font-size: 9px;
    letter-spacing: 0.16em;
    color: #667085;
  }
  .rail ol {
    list-style: none;
    margin-top: 22px;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .rail li {
    display: flex;
    align-items: baseline;
    gap: 12px;
    padding-bottom: 14px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    font-family: "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace;
    font-size: 10px;
    letter-spacing: 0.14em;
    color: #b6c1d4;
  }
  .rail li:last-child { border-bottom: 0; padding-bottom: 0; }
  .rail li::before {
    content: "";
    width: 4px;
    height: 4px;
    flex: none;
    background: #55d6d2;
    transform: translateY(-1px);
  }
  .rail li span {
    margin-left: auto;
    color: #667085;
    font-size: 9px;
  }

  .bottom {
    position: absolute;
    left: 72px;
    right: 72px;
    bottom: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 18px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-family: "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace;
    font-size: 11px;
    letter-spacing: 0.14em;
    color: #8693ab;
  }
  .bottom strong {
    color: #55d6d2;
    font-weight: 500;
  }
</style>
</head>
<body>
  <div class="grid"></div>
  <div class="glow"></div>
  <div class="glow-2"></div>
  <div class="frame"></div>

  <div class="top">
    <div class="brand">
      <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M2 9V2h7" stroke="#edf1f7" stroke-width="1.4" />
        <path d="M26 19v7h-7" stroke="#edf1f7" stroke-width="1.4" />
        <path d="M6 22.5 13 15.5l4 4 7-8" stroke="#55d6d2" stroke-width="1.6" />
        <circle cx="24" cy="11.5" r="2.1" fill="#55d6d2" />
      </svg>
      <div class="wordmark">QDHXY</div>
    </div>
    <div class="top-note">SEARCH GROWTH STUDIO</div>
  </div>

  <div class="main">
    <div class="eyebrow">SEARCH GROWTH · AI VISIBILITY · WEB ENGINEERING</div>
    <h1>让网站成为<br />持续<span class="accent">增长</span>的引擎。</h1>
    <div class="sub">
      程序化 SEO<span></span>GEO<span></span>独立站建设
    </div>
  </div>

  <div class="rail">
    <div class="rail-label">GROWTH SYSTEM</div>
    <ol>
      <li>SEARCH DEMAND <span>01</span></li>
      <li>CONTENT SYSTEM <span>02</span></li>
      <li>AI VISIBILITY <span>03</span></li>
    </ol>
  </div>

  <div class="bottom">
    <div><strong>qdhxy.tech</strong> · 青岛恒心于科技有限公司</div>
    <div>QINGDAO · CHINA</div>
  </div>
</body>
</html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out });
await browser.close();

console.log(`Wrote ${out}`);
