import { chromium } from 'playwright';
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage();
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const info = await page.evaluate(() => {
  const canvases = document.querySelectorAll('canvas');
  const results = [];
  canvases.forEach((c) => {
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    results.push({
      width: c.width, height: c.height,
      clientWidth: c.clientWidth, clientHeight: c.clientHeight,
      hasGL: !!gl,
      renderer: gl ? gl.getParameter(gl.RENDERER) : null,
    });
  });
  return { canvasCount: canvases.length, results };
});
console.log(JSON.stringify(info, null, 2));
console.log('LOGS:\n' + logs.join('\n'));
await browser.close();
