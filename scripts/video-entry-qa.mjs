import { chromium } from "playwright";
import fs from "node:fs/promises";

await fs.mkdir("qa/video-entry", { recursive: true });
const browser = await chromium.launch({ headless: true });
const errors = [];

async function inspect(name, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  page.on("console", message => { if (message.type() === "error") errors.push(`${name}: ${message.text()}`); });
  page.on("pageerror", error => errors.push(`${name}: ${error.message}`));
  await page.goto("http://127.0.0.1:3000", { waitUntil: "domcontentloaded" });
  const video = page.locator(".video-entry-media video");
  await video.waitFor({ state: "visible" });
  await page.waitForTimeout(1200);
  const before = await video.evaluate(node => ({
    currentTime: node.currentTime,
    opacity: Number(node.style.opacity),
    readyState: node.readyState,
    paused: node.paused,
  }));
  await page.waitForTimeout(500);
  const after = await video.evaluate(node => ({ currentTime: node.currentTime, opacity: Number(node.style.opacity) }));
  const state = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    header: document.querySelector(".site-header")?.classList.contains("site-header-entry"),
    title: document.querySelector(".video-entry-hero h1")?.textContent?.trim(),
    heroHeight: document.querySelector(".video-entry-hero")?.getBoundingClientRect().height,
  }));
  await page.screenshot({ path: `qa/video-entry/${name}-hero.png` });

  await video.evaluate(node => {
    node.currentTime = Math.max(0, node.duration - .5);
    node.dispatchEvent(new Event("timeupdate"));
  });
  await page.waitForTimeout(300);
  const fadedOpacity = await video.evaluate(node => Number(node.style.opacity));
  await video.evaluate(node => node.dispatchEvent(new Event("ended")));
  await page.waitForTimeout(500);
  const loopState = await video.evaluate(node => ({ currentTime: node.currentTime, opacity: Number(node.style.opacity), paused: node.paused }));

  await page.locator(".entry-gate").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const existingEntry = await page.locator(".entry-gate").evaluate(node => ({
    title: node.querySelector(".entry-intro h1")?.innerText?.replace(/\s+/g, " ").trim(),
    image: node.querySelector(".entry-landscape")?.getAttribute("src"),
    height: node.getBoundingClientRect().height,
  }));
  await page.screenshot({ path: `qa/video-entry/${name}-existing-entry.png` });

  if (before.readyState < 2 || before.paused || before.opacity < .8 || after.currentTime <= before.currentTime) errors.push(`${name}: video did not play ${JSON.stringify({ before, after })}`);
  if (fadedOpacity > .2 || loopState.opacity < .8 || loopState.paused) errors.push(`${name}: fade loop failed ${JSON.stringify({ fadedOpacity, loopState })}`);
  if (state.overflow || !state.header || state.heroHeight < viewport.height * .95 || state.title !== "Turn every patient signal into the right next step.") errors.push(`${name}: hero state ${JSON.stringify(state)}`);
  if (existingEntry.title !== "A clearer way into care." || !existingEntry.image?.includes("entry-care-landscape") || existingEntry.height < viewport.height * 2) errors.push(`${name}: existing entry changed ${JSON.stringify(existingEntry)}`);
  await page.close();
  return { before, after, fadedOpacity, loopState, state, existingEntry };
}

const desktop = await inspect("desktop", { width: 1440, height: 1000 });
const mobile = await inspect("mobile", { width: 390, height: 844 });
await browser.close();
console.log(JSON.stringify({ desktop, mobile, errors }, null, 2));
if (errors.length) process.exit(1);
