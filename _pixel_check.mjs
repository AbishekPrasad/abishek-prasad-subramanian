import { chromium } from 'playwright';
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

const pixelInfo = await page.evaluate(() => {
  const canvas = document.querySelector('canvas');
  const rect = canvas.getBoundingClientRect();
  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
  const w = canvas.width, h = canvas.height;
  const pixels = new Uint8Array(w * h * 4);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  let nonBlack = 0;
  let maxVal = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    const sum = pixels[i] + pixels[i+1] + pixels[i+2];
    if (sum > 15) nonBlack++;
    if (sum > maxVal) maxVal = sum;
  }
  return { rect: { w: rect.width, h: rect.height }, canvasSize: { w, h }, nonBlackPixels: nonBlack, totalPixels: w*h, maxVal };
});
console.log(JSON.stringify(pixelInfo, null, 2));
console.log('LOGS:\n' + logs.join('\n'));
await browser.close();
