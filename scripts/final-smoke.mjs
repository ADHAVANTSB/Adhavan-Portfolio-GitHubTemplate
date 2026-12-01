import { chromium } from "playwright";
import fs from "node:fs";

const base = process.env.BASE_URL || "http://localhost:3100";
const out = process.env.SHOT_DIR || "artifacts/final-check";
fs.mkdirSync(out, { recursive: true });

const routes = [
  "/",
  "/portfolio",
  "/portfolio/dial-care",
  "/writings",
  "/writings/jwt-authentication-in-aspnet-core-a-working-checklist",
  "/dev-quiz",
  "/discussions",
  "/contact",
  "/manupilot",
  "/about-this-website",
  "/missing-page",
];

const browser = await chromium.launch({ channel: "chrome", headless: true });
const problems = [];

async function check(viewport, label) {
  const context = await browser.newContext({ viewport, colorScheme: "dark" });
  await context.addInitScript(() => sessionStorage.setItem("hasShownGreetingPopup", "true"));
  for (const route of routes) {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" && !message.text().includes("404")) errors.push(message.text());
    });
    let response;
    try {
      response = await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(1200);
    } catch (error) {
      problems.push(`${label} ${route} navigation: ${error.message}`);
      await page.close();
      continue;
    }
    const state = await page.evaluate(() => {
      const visible = (element) => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.visibility !== "hidden" && style.display !== "none" && rect.width > 0 && rect.height > 0;
      };
      const unnamed = [...document.querySelectorAll("button, a")].filter(
        (element) =>
          visible(element) &&
          !element.textContent.trim() &&
          !element.getAttribute("aria-label") &&
          !element.getAttribute("title") &&
          !element.querySelector("img[alt]")
      ).map((element) => element.outerHTML.replace(/\s+/g, " ").slice(0, 220));
      const emptyLinks = [...document.querySelectorAll("a")]
        .filter((a) => visible(a) && (!a.getAttribute("href") || a.getAttribute("href") === "#"))
        .map((a) => a.outerHTML.replace(/\s+/g, " ").slice(0, 220));
      return {
        h1: document.querySelectorAll("h1").length,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        brokenImages: [...document.images].filter((image) => image.complete && image.naturalWidth === 0).length,
        emptyLinks,
        unnamedControls: unnamed,
        loading: document.body.innerText.includes("Please wait..."),
        dark: document.documentElement.classList.contains("dark"),
      };
    });
    const name = route === "/" ? "home" : route.replaceAll("/", "-").replace(/^-/, "");
    await page.screenshot({ path: `${out}/${label}-${name}.png`, fullPage: true });
    if (response?.status() !== (route === "/missing-page" ? 404 : 200)) {
      problems.push(`${label} ${route} status ${response?.status()}`);
    }
    if (state.h1 !== 1) problems.push(`${label} ${route} h1 ${state.h1}`);
    if (state.overflow > 1) problems.push(`${label} ${route} overflow ${state.overflow}px`);
    if (state.brokenImages) problems.push(`${label} ${route} broken images ${state.brokenImages}`);
    if (state.emptyLinks.length) problems.push(`${label} ${route} empty links: ${state.emptyLinks.join(" || ")}`);
    if (state.unnamedControls.length) problems.push(`${label} ${route} unnamed controls: ${state.unnamedControls.join(" || ")}`);
    if (state.loading) problems.push(`${label} ${route} stuck loading`);
    if (!state.dark) problems.push(`${label} ${route} lost dark theme`);
    if (errors.length) problems.push(`${label} ${route} console: ${errors.slice(0, 2).join(" | ")}`);
    console.log(`${label.padEnd(5)} ${route.padEnd(72)} ${response?.status()} h1=${state.h1} overflow=${state.overflow}`);
    await page.close();
  }
  await context.close();
}

await check({ width: 1440, height: 900 }, "desktop");
await check({ width: 390, height: 844 }, "mobile");
await browser.close();
fs.writeFileSync(`${out}/report.json`, JSON.stringify({ problems }, null, 2));
console.log(problems.length ? `PROBLEMS:\n${problems.join("\n")}` : "No problems found.");
