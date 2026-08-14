import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
await page.setContent('<canvas id="c" width="800" height="600"></canvas>');
const info = await page.evaluate(async () => {
  const canvas = document.getElementById('c');
  const gl = canvas.getContext('webgl2');
  gl.clearColor(1, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  const pixels = new Uint8Array(4);
  gl.readPixels(400, 300, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  return Array.from(pixels);
});
console.log('pixel at center after manual clear:', info);
await browser.close();
