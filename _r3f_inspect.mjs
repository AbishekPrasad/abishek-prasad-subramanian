import { chromium } from 'playwright';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
const info = await page.evaluate(() => {
  const r3f = window.__r3f;
  if (!r3f) return { error: 'no r3f state' };
  const scene = r3f.scene;
  const camera = r3f.camera;
  const gl = r3f.gl;
  // force a render
  gl.render(scene, camera);
  const canvas = gl.domElement;
  const glctx = gl.getContext();
  const pixels = new Uint8Array(canvas.width * canvas.height * 4);
  glctx.readPixels(0, 0, canvas.width, canvas.height, glctx.RGBA, glctx.UNSIGNED_BYTE, pixels);
  let nonBlack = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i] + pixels[i+1] + pixels[i+2] > 15) nonBlack++;
  }
  return {
    sceneChildren: scene.children.map(c => ({ type: c.type, visible: c.visible, position: c.position.toArray() })),
    cameraPos: camera.position.toArray(),
    cameraNear: camera.near,
    cameraFar: camera.far,
    autoClear: gl.autoClear,
    nonBlackAfterManualRender: nonBlack,
  };
});
console.log(JSON.stringify(info, null, 2));
console.log('LOGS:\n' + logs.join('\n'));
await browser.close();
