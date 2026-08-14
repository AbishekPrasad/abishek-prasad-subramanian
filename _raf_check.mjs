import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
const info = await page.evaluate(() => new Promise((resolve) => {
  let count = 0;
  const start = performance.now();
  function loop() {
    count++;
    if (performance.now() - start < 1000) {
      requestAnimationFrame(loop);
    } else {
      resolve({ visibilityState: document.visibilityState, hidden: document.hidden, rafCount: count });
    }
  }
  requestAnimationFrame(loop);
}));
console.log(JSON.stringify(info));
await browser.close();
