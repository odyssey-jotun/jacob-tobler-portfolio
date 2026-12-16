// Prints the letter-size portfolio PDFs from print/*.html and saves a PNG of each page.
// Run from the print folder:  cd print && node ../tools/render.cjs samples   (or template)
// Needs Playwright: npm i -D playwright && npx playwright install chromium
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const path = require('path'), fs = require('fs');
const name = process.argv[2];
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1056, height: 816 }, deviceScaleFactor: 1.5 });
  await page.goto('file://' + path.resolve(name + '.html'));
  await page.waitForLoadState('networkidle');
  await page.pdf({ path: name + '.pdf', width: '11in', height: '8.5in', printBackground: true, preferCSSPageSize: true });
  fs.mkdirSync('shots', { recursive: true });
  const n = await page.locator('section.page').count();
  for (let i = 0; i < n; i++) await page.locator('section.page').nth(i).screenshot({ path: `shots/${name}-${i + 1}.png` });
  console.log(`${name}.pdf: ${n} pages`);
  await browser.close();
})();
