import { chromium } from "playwright";
import fs from "node:fs/promises";

const baseUrl = "http://127.0.0.1:3000";
const announcementPath = "/news/tiphub-allocation";
const tipHubUrl = "https://tiphub-prototype-review.vercel.app/companies/triaroute";
const expectedTitle = "TriaRoute joins the TipHub portfolio";
const expectedDescription = "TipHub announces a $525K portfolio allocation to TriaRoute, supporting its work across healthcare AI and care routing.";
await fs.mkdir("qa/tiphub-announcement", { recursive: true });

const browser = await chromium.launch({ headless: true });
const errors = [];

async function inspect(name, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  page.on("console", message => { if (message.type() === "error") errors.push(`${name}: ${message.text()}`); });
  page.on("pageerror", error => errors.push(`${name}: ${error.message}`));

  const homeResponse = await page.goto(baseUrl, { waitUntil: "networkidle" });
  const section = page.locator(".portfolio-announcement");
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const homeState = await section.evaluate(node => ({
    visible: getComputedStyle(node.querySelector(".portfolio-announcement-copy")).opacity,
    title: node.querySelector("h2")?.textContent?.replace(/\s+/g, " ").trim(),
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    tipHubHref: node.querySelector("a[target='_blank']")?.getAttribute("href"),
  }));
  await page.screenshot({ path: `qa/tiphub-announcement/${name}-homepage.png` });
  if (!homeResponse?.ok() || homeState.visible !== "1" || homeState.overflow || homeState.tipHubHref !== tipHubUrl || !homeState.title?.includes("$525K allocation")) errors.push(`${name} homepage: ${JSON.stringify(homeState)}`);

  await Promise.all([
    page.waitForURL(`${baseUrl}${announcementPath}`, { timeout: 10000 }),
    section.getByRole("link", { name: /Read the announcement/ }).click(),
  ]);
  await page.waitForLoadState("networkidle");
  const pageState = await page.evaluate(() => ({
    path: location.pathname,
    title: document.title,
    description: document.querySelector("meta[name='description']")?.getAttribute("content"),
    canonical: document.querySelector("link[rel='canonical']")?.getAttribute("href"),
    ogTitle: document.querySelector("meta[property='og:title']")?.getAttribute("content"),
    ogDescription: document.querySelector("meta[property='og:description']")?.getAttribute("content"),
    h1: document.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim(),
    facts: document.querySelectorAll(".announcement-fact-grid>div").length,
    disclosure: document.querySelector(".announcement-disclosure")?.textContent?.replace(/\s+/g, " ").trim(),
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    brokenImages: [...document.images].filter(image => image.complete && image.naturalWidth === 0).length,
  }));
  await page.screenshot({ path: `qa/tiphub-announcement/${name}-page.png`, fullPage: true });
  if (pageState.path !== announcementPath || pageState.title !== expectedTitle || pageState.description !== expectedDescription || pageState.canonical !== "https://www.triaroute.com/news/tiphub-allocation" || pageState.ogTitle !== expectedTitle || pageState.ogDescription !== expectedDescription || !pageState.h1?.includes("$525K allocation") || pageState.facts !== 6 || !pageState.disclosure?.includes("does not independently represent the company’s total financing") || pageState.overflow || pageState.brokenImages) errors.push(`${name} page: ${JSON.stringify(pageState)}`);

  await page.close();
  return { homeState, pageState };
}

const desktop = await inspect("desktop", { width: 1440, height: 1000 });
const mobile = await inspect("mobile", { width: 390, height: 844 });

const reduced = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
await reduced.goto(`${baseUrl}${announcementPath}`, { waitUntil: "networkidle" });
const reducedVisible = await reduced.locator("[data-reveal]").first().evaluate(node => getComputedStyle(node).opacity);
if (reducedVisible !== "1") errors.push(`Reduced motion content hidden: ${reducedVisible}`);
const externalResponse = await reduced.request.get(tipHubUrl);
if (!externalResponse.ok()) errors.push(`TipHub external link returned ${externalResponse.status()}`);
await reduced.close();

await browser.close();
console.log(JSON.stringify({ desktop, mobile, reducedVisible, tipHubStatus: externalResponse.status(), errors }, null, 2));
if (errors.length) process.exit(1);
