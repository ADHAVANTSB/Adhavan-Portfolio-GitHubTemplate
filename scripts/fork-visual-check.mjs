import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const base = process.env.BASE_URL || "http://localhost:3100";
const out = process.env.SHOT_DIR || "artifacts/fork-check";
await mkdir(out, { recursive: true });

const routes = [
  ["home", "/"],
  ["portfolio", "/portfolio"],
  ["project", "/portfolio/dial-care"],
  ["writings", "/writings"],
  ["blog", "/writings/a-github-style-portfolio-without-the-javascript-tax"],
  ["quiz", "/dev-quiz"],
  ["discussions", "/discussions"],
  ["contact", "/contact"],
  ["manupilot", "/manupilot"],
  ["about", "/about-this-website"],
];

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});
const problems = [];

for (const [width, height, label] of [
  [1440, 1000, "desktop"],
  [390, 844, "mobile"],
]) {
  const context = await browser.newContext({
    viewport: { width, height },
    colorScheme: "dark",
    reducedMotion: "no-preference",
  });
  await context.addInitScript(() => {
    window.sessionStorage.setItem("hasShownGreetingPopup", "true");
  });
  for (const [name, route] of routes) {
    const page = await context.newPage();
    const errors = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    let response;
    try {
      response = await page.goto(base + route, {
        waitUntil: "domcontentloaded",
        timeout: 180000,
      });
      try { await page.waitForFunction(() => !document.body.innerText.includes("Please wait..."), { timeout: 30000 }); } catch {}
    } catch (error) {
      problems.push(`${label} ${name}: navigation failed: ${error.message}`);
      await page.close();
      continue;
    }

    const status = response?.status();
    const title = await page.title();
    const h1 = await page.locator("h1").count();
    const data = await page.evaluate(() => {
      const doc = document.documentElement;
      const broken = [...document.images]
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"));
      const body = document.body.innerText;
      return {
        overflow: doc.scrollWidth - doc.clientWidth,
        broken,
        hasEmanuele: /Emanuele Sgroi/i.test(body),
        hasManuPilot: /ManuPilot/i.test(body),
        bodyStart: body.slice(0, 500).replace(/\s+/g, " "),
      };
    });

    if (status !== 200) problems.push(`${label} ${name}: HTTP ${status}`);
    if (h1 !== 1) problems.push(`${label} ${name}: ${h1} h1 elements`);
    if (data.overflow > 1) problems.push(`${label} ${name}: horizontal overflow ${data.overflow}px`);
    if (data.broken.length) problems.push(`${label} ${name}: broken images ${data.broken.join(", ")}`);
    const realErrors = errors.filter((e) => !/Download the React DevTools/.test(e)); if (realErrors.length) problems.push(`${label} ${name}: console ${realErrors.slice(0, 2).join(" | ")}`);

    const file = path.join(out, `${label}-${name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(
      `${label} ${name}: HTTP ${status}, h1 ${h1}, overflow ${data.overflow}, images ${data.broken.length}, emanuele ${data.hasEmanuele}, manupilot ${data.hasManuPilot}, errors ${errors.length}`
    );
    if (data.hasEmanuele || data.hasManuPilot) {
      console.log(`  text: ${data.bodyStart}`);
    }
    await page.close();
  }
  await context.close();
}

await browser.close();
console.log("\nScreenshots:", out);
if (problems.length) {
  console.log("PROBLEMS:\n" + problems.map((item) => `- ${item}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log("No route problems detected.");
}
