import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const routes = ["product/route", "product/summary", "platform", "governance"];
const output = "qa/redesign-pass";
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const errors = [];
page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
page.on("pageerror", error => errors.push(error.message));

for (const route of routes) {
  const slug = route.replaceAll("/", "-");
  await page.goto(`http://127.0.0.1:3000/${route}`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${output}/${slug}-hero.png` });

  const heroTravel = await page.locator(".page-hero-scroll").evaluate(node => node.scrollHeight - window.innerHeight);
  await page.evaluate(y => window.scrollTo(0, y * 0.62), heroTravel);
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${output}/${slug}-hero-mid.png` });

  const chapterY = await page.locator(".story-section").first().evaluate(node => {
    const rect = node.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    return top + (node.scrollHeight - window.innerHeight) * 0.58;
  });
  await page.evaluate(y => window.scrollTo(0, y), chapterY);
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${output}/${slug}-chapter.png` });

  const state = await page.evaluate(() => {
    const progress = document.querySelector(".chapter-progress i");
    const animated = document.querySelector(".story-section .route-branch, .story-section .summary-source, .story-section .operating-layer, .story-section .trace-line");
    return {
      height: document.documentElement.scrollHeight,
      progress: progress ? getComputedStyle(progress).transform : "missing",
      animated: animated ? `${getComputedStyle(animated).transform} / ${getComputedStyle(animated).strokeDashoffset}` : "missing",
    };
  });
  console.log(route, state);
}

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
for (const route of ["product/route", "governance"]) {
  const slug = route.replaceAll("/", "-");
  await mobile.goto(`http://127.0.0.1:3000/${route}`, { waitUntil: "networkidle" });
  await mobile.screenshot({ path: `${output}/${slug}-mobile-hero.png` });
  const firstChapter = await mobile.locator(".story-section").first().evaluate(node => node.getBoundingClientRect().top + window.scrollY + 180);
  await mobile.evaluate(y => window.scrollTo(0, y), firstChapter);
  await mobile.waitForTimeout(500);
  await mobile.screenshot({ path: `${output}/${slug}-mobile-chapter.png` });
}
await mobile.close();

const reduced = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
await reduced.goto("http://127.0.0.1:3000/product/route", { waitUntil: "networkidle" });
const reducedState = await reduced.evaluate(() => ({
  heroPosition: getComputedStyle(document.querySelector(".page-hero-scroll .hero")).position,
  heroHeight: document.querySelector(".page-hero-scroll").getBoundingClientRect().height,
  chapterHeight: document.querySelector(".story-section").getBoundingClientRect().height,
}));
console.log("reducedMotion", reducedState);
await reduced.close();

console.log("consoleErrors", errors);
await browser.close();
