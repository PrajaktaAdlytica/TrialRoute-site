import { chromium } from "playwright";
import fs from "node:fs/promises";

await fs.mkdir("qa/entry-3d", { recursive: true });
const browser = await chromium.launch({ headless: true });
const errors = [];

async function inspect(viewport, name) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  page.on("pageerror", error => errors.push(`${name}: ${error.message}`));
  await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
  await page.locator(".entry-webgl.ready").waitFor({ state: "visible", timeout: 10000 });
  await page.waitForTimeout(500);

  const beforeState = await page.locator(".entry-webgl").evaluate(node => {
    const canvas = node.querySelector("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    const pixels = new Uint8Array(64 * 64 * 4);
    gl.readPixels(Math.max(0, canvas.width / 2 - 32), Math.max(0, canvas.height / 2 - 32), 64, 64, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    let colored = 0;
    const colors = new Set();
    for (let index = 0; index < pixels.length; index += 4) {
      const key = `${pixels[index] >> 4}-${pixels[index + 1] >> 4}-${pixels[index + 2] >> 4}`;
      colors.add(key);
      if (pixels[index] + pixels[index + 1] + pixels[index + 2] > 24) colored += 1;
    }
    return { width: canvas.width, height: canvas.height, colored, colors: colors.size, camera: node.dataset.camera, progress: node.dataset.progress };
  });
  const before = await page.screenshot({ path: `qa/entry-3d/${name}-before.png` });

  await page.mouse.move(viewport.width * .82, viewport.height * .28);
  const entryY = await page.locator(".entry-gate").evaluate(node => node.offsetTop + (node.scrollHeight - window.innerHeight) * .58);
  await page.evaluate(value => window.scrollTo(0, value), entryY);
  await page.waitForTimeout(800);
  const afterState = await page.locator(".entry-webgl").evaluate(node => ({ camera: node.dataset.camera, progress: node.dataset.progress }));
  const after = await page.screenshot({ path: `qa/entry-3d/${name}-after.png` });

  if (beforeState.width < viewport.width || beforeState.height < viewport.height) errors.push(`${name}: canvas is undersized ${JSON.stringify(beforeState)}`);
  if (beforeState.colored < 3000 || beforeState.colors < 20) errors.push(`${name}: canvas appears blank ${JSON.stringify(beforeState)}`);
  if (beforeState.camera === afterState.camera || Number(afterState.progress) < .45) errors.push(`${name}: camera did not move ${JSON.stringify({ beforeState, afterState })}`);
  if (before.equals(after)) errors.push(`${name}: rendered frames are identical`);
  await page.close();
  return { beforeState, afterState };
}

const desktop = await inspect({ width: 1440, height: 1000 }, "desktop");
const mobile = await inspect({ width: 390, height: 844 }, "mobile");
await browser.close();
console.log(JSON.stringify({ desktop, mobile, errors }, null, 2));
if (errors.length) process.exit(1);
