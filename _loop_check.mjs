import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
await page.addInitScript(() => {
  window.__renderCount = 0;
  const origRAF = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (cb) => {
    return origRAF((t) => {
      window.__rafCount = (window.__rafCount || 0) + 1;
      return cb(t);
    });
  };
});
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const info = await page.evaluate(() => {
  const r3f = window.__r3f;
  let renderCallCount = 'n/a';
  if (r3f) {
    const gl = r3f.gl;
    const orig = gl.render.bind(gl);
    let count = 0;
    gl.render = (...args) => { count++; return orig(...args); };
    // wait via busy loop not possible in sync evaluate; just report rafCount so far
  }
  return { rafCount: window.__rafCount, hasR3f: !!r3f };
});
console.log(JSON.stringify(info));
await page.waitForTimeout(1000);
const info2 = await page.evaluate(() => ({ rafCount: window.__rafCount }));
console.log('after another 1s:', JSON.stringify(info2));
console.log('LOGS:\n' + logs.join('\n'));
await browser.close();
