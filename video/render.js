// Usage: node render.js <scene.html> <framesDir> <seconds> [fps] [width] [height]
// Renders a deterministic canvas animation frame by frame to PNGs.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const [html, outDir, secs, fpsArg, wArg, hArg] = process.argv.slice(2);
  const fps = Number(fpsArg || 60);
  const total = Math.round(Number(secs) * fps);
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: Number(wArg || 1920), height: Number(hArg || 1080) }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(html));
  for (let i = 0; i < total; i++) {
    await page.evaluate((t) => window.render(t), i / fps);
    await page.screenshot({ path: path.join(outDir, `f_${String(i).padStart(4, '0')}.png`) });
  }
  await browser.close();
  console.log(`rendered ${total} frames`);
})();
