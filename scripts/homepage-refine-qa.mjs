import { chromium } from "playwright";
import fs from "node:fs/promises";

await fs.mkdir("qa/homepage-refine", { recursive: true });
const browser = await chromium.launch({ headless: true });
const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
page.on("pageerror", error => errors.push(error.message));
await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1800);
await page.screenshot({ path: "qa/homepage-refine/00-entry-desktop.png" });
const entryState = await page.evaluate(() => ({
  imageReady: document.querySelector(".entry-landscape").complete,
  imageWidth: document.querySelector(".entry-landscape").naturalWidth,
  entryHeader: document.querySelector(".site-header").classList.contains("site-header-entry"),
}));
if (!entryState.entryHeader || !entryState.imageReady || entryState.imageWidth < 1200) errors.push(`entry: ${JSON.stringify(entryState)}`);
await page.getByRole("link", { name: /Follow one care signal/ }).click();
await page.waitForTimeout(900);
const entryTransition = await page.evaluate(() => ({
  scrollY: window.scrollY,
  innerHeight: window.innerHeight,
  entryHeader: document.querySelector(".site-header").classList.contains("site-header-entry"),
}));
if (entryTransition.scrollY < entryTransition.innerHeight * .65 || !entryTransition.entryHeader) errors.push(`entry transition: ${JSON.stringify(entryTransition)}`);

async function capture(selector, name, progress) {
  const y = await page.locator(selector).evaluate((node, ratio) => {
    const top = node.getBoundingClientRect().top + window.scrollY;
    return top + Math.max(0, node.scrollHeight - window.innerHeight) * ratio;
  }, progress);
  await page.evaluate(value => window.scrollTo(0, value), y);
  await page.waitForTimeout(650);
  await page.screenshot({ path: `qa/homepage-refine/${name}.png` });
}

await capture(".entry-gate", "00-entry-arrival", .25);
await capture(".entry-gate", "00-entry-structure", .56);
await capture(".entry-gate", "00-entry-route", .86);
await capture(".story-hero", "01-hero-mid", .48);
const releasedHeader = await page.locator(".site-header").evaluate(node => !node.classList.contains("site-header-entry"));
if (!releasedHeader) errors.push("entry header did not release to the default navigation");
await capture(".signal-intake-story", "02-intake-open", .12);
await capture(".signal-intake-story", "03-intake-structured", .8);
await capture(".care-current", "04-current", .45);
await capture(".home-product-story", "05-product-intake", .08);
await capture(".home-product-story", "06-product-route", .47);
await capture(".home-product-story", "07-product-summary", .88);
await capture(".care-worlds", "08-care-worlds", .35);
await capture(".home-evidence", "09-evidence", .35);

const state = await page.evaluate(() => ({
  bodyText: document.body.innerText.length,
  overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  overlay: Boolean(document.querySelector("[data-nextjs-dialog], .vite-error-overlay, #webpack-dev-server-client-overlay")),
  requestOpacity: getComputedStyle(document.querySelector(".request-window")).opacity,
  productProgress: getComputedStyle(document.querySelector(".product-progress-fill")).transform,
}));
if (state.overflow || state.overlay || state.bodyText < 1000) errors.push(JSON.stringify(state));
await page.close();

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
mobile.on("pageerror", error => errors.push(`mobile: ${error.message}`));
await mobile.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
await mobile.waitForTimeout(1200);
await mobile.screenshot({ path: "qa/homepage-refine/00-entry-mobile.png" });
for (const [ratio, name] of [[.25, "00-entry-mobile-arrival"], [.56, "00-entry-mobile-structure"], [.86, "00-entry-mobile-route"]]) {
  const y = await mobile.locator(".entry-gate").evaluate((node, progress) => node.offsetTop + Math.max(0, node.scrollHeight - window.innerHeight) * progress, ratio);
  await mobile.evaluate(value => window.scrollTo(0, value), y);
  await mobile.waitForTimeout(500);
  await mobile.screenshot({ path: `qa/homepage-refine/${name}.png` });
}
for (const [selector, name] of [[".signal-intake-story", "10-mobile-intake"], [".home-product-story", "11-mobile-product"], [".home-evidence", "12-mobile-evidence"]]) {
  await mobile.locator(selector).scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(350);
  await mobile.screenshot({ path: `qa/homepage-refine/${name}.png` });
}
const mobileOverflow = await mobile.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
if (mobileOverflow) errors.push("mobile horizontal overflow");

await mobile.close();
await browser.close();
console.log(JSON.stringify({ state, errors }, null, 2));
if (errors.length) process.exit(1);
