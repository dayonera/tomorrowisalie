// Usage: node render.js <scene.html> <framesDir> <seconds> [fps]
// Renders a deterministic canvas animation frame by frame to PNGs.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const [html, outDir, secs, fpsArg] = process.argv.slice(2);
  const fps = Number(fpsArg || 60);
  const total = Math.round(Number(secs) * fps);
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 2560 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(html));
  for (let i = 0; i < total; i++) {
    await page.evaluate((t) => window.render(t), i / fps);
    await page.screenshot({ path: path.join(outDir, `f_${String(i).padStart(4, '0')}.png`) });
  }
  await browser.close();
  console.log(`rendered ${total} frames`);
})();
