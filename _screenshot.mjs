import { chromium } from 'playwright';

const url = 'http://localhost:5173/';
const outDir = 'C:\\Users\\abish\\AppData\\Local\\Temp\\claude\\c--DDRIVE-my-portfolio\\5d8afb14-2d12-46e2-b6a2-12a0c467b51b\\scratchpad';

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
});

const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

const consoleErrors = [];

for (const [name, viewport] of Object.entries(viewports)) {
  const page = await browser.newPage({ viewport });
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`[${name}] ${msg.text()}`);
  });
  page.on('pageerror', (err) => consoleErrors.push(`[${name}] pageerror: ${err.message}`));

  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1200); // let 3d canvas + animations settle

  await page.screenshot({ path: `${outDir}/${name}-hero.png` });

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.35));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/${name}-mid.png` });

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outDir}/${name}-bottom.png` });

  if (name === 'mobile') {
    const btn = await page.$('button[aria-label="Toggle menu"]');
    if (btn) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      await btn.click();
      await page.waitForTimeout(400);
      await page.screenshot({ path: `${outDir}/${name}-menu.png` });
    }
  }

  await page.close();
}

await browser.close();

if (consoleErrors.length) {
  console.log('CONSOLE ERRORS:\n' + consoleErrors.join('\n'));
} else {
  console.log('No console errors.');
}
