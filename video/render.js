// Usage:
//   node render.js <sceneId> <framesDir> [width] [height] [fps]     render all frames of a scene
//   node render.js <sceneId> <outPng> sheet <t1,t2,...> [w] [h]    contact sheet of chosen times (seconds)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const [id, out, a3, a4, a5] = process.argv.slice(2);
  const sheet = a3 === 'sheet';
  const w = Number((sheet ? a5 : a3) || 1920), h = Number((sheet ? process.argv[7] : a4) || 1080);
  const fps = Number((!sheet && a5) || 60);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE ERROR', id, e.message));
  await page.goto('file://' + path.resolve(__dirname, process.env.PAGE || 'scene.html') + '?s=' + id + (process.env.CAP_LANG ? '&lang=' + process.env.CAP_LANG : '') + (process.env.QUERY ? '&' + process.env.QUERY : ''));
  const dur = await page.evaluate(() => window.DUR);
  if (sheet) {
    const times = a4.split(',').map(Number);
    fs.mkdirSync(out, { recursive: true });
    for (let i = 0; i < times.length; i++) {
      await page.evaluate((t) => window.render(t), times[i]);
      await page.screenshot({ path: path.join(out, `c_${String(i).padStart(2, '0')}.png`) });
    }
  } else {
    fs.mkdirSync(out, { recursive: true });
    const total = Math.round(dur * fps);
    for (let i = 0; i < total; i++) {
      await page.evaluate((t) => window.render(t), i / fps);
      await page.screenshot({ path: path.join(out, `f_${String(i).padStart(4, '0')}.png`) });
    }
    console.log(`scene ${id}: ${total} frames`);
  }
  await browser.close();
})();
