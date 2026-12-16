// Screenshots each page at laptop and phone width, sliced into readable segments,
// and reports horizontal overflow. Usage: node tools/shoot.cjs http://127.0.0.1:PORT/ [path ...]
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const sharp = require(process.env.SHARP || 'sharp');
const fs = require('fs');
const [base, ...paths] = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch();
  fs.mkdirSync('shots', { recursive: true });
  for (const p of paths.length ? paths : ['']) {
    for (const [label, width, dpr] of [['laptop', 1280, 1], ['phone', 390, 2]]) {
      const page = await browser.newPage({ viewport: { width, height: 844 }, deviceScaleFactor: dpr });
      await page.goto(base + p, { waitUntil: 'networkidle' });
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
      await page.waitForTimeout(400);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const title = await page.title();
      const file = `shots/${(p || 'index').replace(/\W+/g, '_')}-${label}.png`;
      await page.screenshot({ path: file, fullPage: true });
      const meta = await sharp(file).metadata();
      const seg = 1100 * dpr; let n = 0;
      for (let top = 0; top < meta.height; top += seg, n++) {
        await sharp(file).extract({ left: 0, top, width: meta.width, height: Math.min(seg, meta.height - top) }).resize({ width: label === 'phone' ? 390 : 1280 }).toFile(file.replace('.png', `-${n + 1}.png`));
      }
      console.log(`${title} | ${label} | overflow ${over}px | ${n} segments`);
      await page.close();
    }
  }
  await browser.close();
})();
