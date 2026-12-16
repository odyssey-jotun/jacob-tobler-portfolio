// Makes the web copies of every graded photo: img/web/<name>-800.webp and -1600.webp,
// plus img/og.jpg (link preview). Run from the repo root: node tools/web-images.cjs
// sharp drops all photo metadata (EXIF, GPS) unless told otherwise; keep it that way.
const sharp = require(process.env.SHARP || 'sharp');
const fs = require('fs');
(async () => {
  const dims = {};
  for (const f of fs.readdirSync('img').filter(f => f.endsWith('.jpg') && f !== 'og.jpg')) {
    const name = f.replace('.jpg', '');
    const meta = await sharp(`img/${f}`).metadata();
    dims[name] = [meta.width, meta.height];
    for (const w of [800, 1600]) {
      await sharp(`img/${f}`).resize({ width: Math.min(w, meta.width) }).webp({ quality: w === 800 ? 74 : 78 }).toFile(`img/web/${name}-${w}.webp`);
    }
  }
  fs.writeFileSync('img/web/sizes.json', JSON.stringify(dims, null, 1));
  // Link preview: Angron on the page color with the name beside it
  const fig = await sharp('img/angron-front.jpg').resize({ height: 630 }).toBuffer();
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#141416"/>
    <text x="70" y="300" font-family="Avenir Next Condensed, Barlow Condensed, sans-serif" font-weight="600" font-size="84" fill="#eeebe5">Jacob Tobler</text>
    <text x="72" y="360" font-family="Avenir Next, Barlow, sans-serif" font-size="34" fill="#aaa69f">Miniature painting</text></svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: fig, left: 1200 - 472 - 40, top: 0 }]).jpeg({ quality: 84 }).toFile('img/og.jpg');
  console.log(Object.keys(dims).length, 'photos');
})();
