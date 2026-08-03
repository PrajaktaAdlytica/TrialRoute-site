import { chromium } from "playwright";
import fs from "node:fs/promises";

await fs.mkdir("qa", { recursive: true });
const browser = await chromium.launch();
const errors = [];
const routes = [
  "/", "/product", "/product/intake", "/product/route", "/product/summary",
  "/platform", "/solutions", "/solutions/clinics", "/solutions/hospital-opds",
  "/solutions/insurers", "/solutions/telemedicine", "/governance", "/pricing",
  "/company", "/contact", "/demo", "/sign-in", "/privacy", "/security",
  "/accessibility", "/terms", "/news/tiphub-allocation",
];

for (const [name, viewport] of [["desktop", { width: 1440, height: 1000 }], ["mobile", { width: 390, height: 844 }]]) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  page.on("console", msg => { if (msg.type() === "error" && !msg.text().includes("webpack-hmr")) errors.push(`${name}: ${msg.text()}`); });
  page.on("pageerror", error => errors.push(`${name}: ${error.message}`));
  for (const route of routes) {
    const response = await page.goto(`http://127.0.0.1:3000${route}`, { waitUntil: "networkidle" });
    const bodyLength = (await page.locator("body").innerText()).trim().length;
    const horizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    if (!response?.ok() || bodyLength < 100 || horizontalOverflow) errors.push(`${name} ${route}: status=${response?.status()} chars=${bodyLength} overflow=${horizontalOverflow}`);
    const pageState = await page.evaluate(() => ({
      brokenImages: [...document.images].filter(image => image.complete && image.naturalWidth === 0).map(image => image.currentSrc || image.src),
      unnamedButtons: [...document.querySelectorAll("button")].filter(button => !button.getAttribute("aria-label") && !button.textContent?.trim()).length,
      emptyLinks: [...document.querySelectorAll("a")].filter(link => !link.getAttribute("aria-label") && !link.textContent?.trim() && !link.querySelector("img[alt]")).length,
      headings: document.querySelectorAll("h1").length,
    }));
    const expectedHeadings = route === "/" ? 2 : 1;
    if (pageState.brokenImages.length || pageState.unnamedButtons || pageState.emptyLinks || pageState.headings !== expectedHeadings) {
      errors.push(`${name} ${route}: semantics=${JSON.stringify(pageState)}`);
    }
    if (["/", "/demo", "/sign-in"].includes(route)) await page.screenshot({ path: `qa/${name}-${route === "/" ? "home" : route.slice(1)}.png`, fullPage: route === "/" });
  }
  if (name === "mobile") {
    await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
    await page.locator(".mobile-toggle").click();
    if (!(await page.locator(".mobile-sheet").isVisible())) errors.push("Mobile navigation did not open");
    await page.keyboard.press("Escape");
    if (await page.locator(".mobile-sheet").count()) errors.push("Escape did not close mobile navigation");
  }
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Product/ }).click();
if (!(await page.locator(".product-dropdown").isVisible())) errors.push("Product dropdown did not open");
await page.keyboard.press("Escape");
if (await page.locator(".product-dropdown").count()) errors.push("Escape did not close Product dropdown");
const faqButtons = page.locator(".home-faq article button");
if (await faqButtons.count() !== 6) errors.push("Homepage FAQ count is incorrect");
await faqButtons.nth(1).click();
if (!(await page.locator(".home-faq article").nth(1).getAttribute("class"))?.includes("open")) errors.push("FAQ accordion did not change state");
await page.goto("http://127.0.0.1:3000/demo", { waitUntil: "networkidle" });
await page.getByLabel("Full name").fill("Anna Kowalska");
await page.getByLabel("Work email").fill("anna@example.pl");
await page.getByLabel("Organisation", { exact: true }).fill("Demo Clinic");
await page.getByLabel("Role").fill("Medical director");
await page.locator("select").nth(0).selectOption({ label: "Clinic" });
await page.locator("select").nth(2).selectOption({ label: "1,000–10,000" });
await page.getByLabel("What pathway should we explore?").fill("Digital front-door intake and routing.");
await page.getByLabel(/I agree/).check();
await page.locator(".demo-form button[type=submit]").click();
await page.waitForTimeout(100);
if (!(await page.locator(".form-success").isVisible())) errors.push("Demo form success state missing");
await page.goto("http://127.0.0.1:3000/sign-in", { waitUntil: "networkidle" });
await page.getByLabel("Work email").fill("anna@organisation.pl");
await page.getByLabel("Password", { exact: true }).fill("demo-password");
await page.getByRole("button", { name: "Show password" }).click();
if (await page.getByLabel("Password", { exact: true }).getAttribute("type") !== "text") errors.push("Password visibility control failed");
await page.getByRole("button", { name: "Sign in", exact: true }).click();
if (!(await page.locator(".auth-notice").isVisible())) errors.push("Demo authentication notice missing");

await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
const internalHrefs = await page.locator("a[href^='/']").evaluateAll(links => [...new Set(links.map(link => link.getAttribute("href")))]);
for (const href of internalHrefs) {
  const response = await page.request.get(`http://127.0.0.1:3000${href}`);
  if (!response.ok()) errors.push(`Broken internal link ${href}: ${response.status()}`);
}

const reduced = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
await reduced.goto("http://127.0.0.1:3000/product/route", { waitUntil: "networkidle" });
const reducedState = await reduced.evaluate(() => ({
  overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  heroPosition: getComputedStyle(document.querySelector(".page-hero-scroll .hero")).position,
  bodyText: document.body.innerText.length,
}));
if (reducedState.overflow || reducedState.bodyText < 1000) errors.push(`Reduced motion: ${JSON.stringify(reducedState)}`);
await reduced.close();
await browser.close();
console.log(JSON.stringify({ routes: routes.length, viewports: 2, internalLinks: internalHrefs.length, reducedMotion: reducedState, errors }, null, 2));
if (errors.length) process.exit(1);
