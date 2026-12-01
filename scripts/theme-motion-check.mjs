import { chromium } from "playwright";

const base = process.env.BASE_URL || "http://localhost:3100";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];

async function inspect(context, label) {
  const page = await context.newPage();
  const fonts = [];
  page.on("request", (request) => {
    if (request.url().includes("fonts.googleapis.com") || request.url().includes("fonts.gstatic.com")) {
      fonts.push(request.url());
    }
  });
  await page.goto(base, { waitUntil: "domcontentloaded" });
  const state = await page.evaluate(() => {
    const root = document.documentElement;
    return {
      dark: root.classList.contains("dark"),
      colorScheme: root.style.colorScheme,
      background: getComputedStyle(document.body).backgroundColor,
      poppins: getComputedStyle(document.querySelector(".poppins-regular") || document.body).fontFamily,
      fontReady: document.fonts.check('16px "Poppins"'),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      h1: document.querySelectorAll("h1").length,
    };
  });
  results.push({ label, ...state, googleFontRequests: fonts.length });
  return page;
}

const dark = await browser.newContext({ colorScheme: "dark" });
const darkPage = await inspect(dark, "os-dark-default");
await darkPage.reload({ waitUntil: "domcontentloaded" });
const afterReload = await darkPage.evaluate(() => ({
  dark: document.documentElement.classList.contains("dark"),
  background: getComputedStyle(document.body).backgroundColor,
}));
results.push({ label: "os-dark-reload", ...afterReload });

const toggle = darkPage.locator("[data-theme-toggle]").first();
await toggle.click();
await darkPage.waitForTimeout(250);
results.push({
  label: "manual-light-override",
  ...(await darkPage.evaluate(() => ({
    dark: document.documentElement.classList.contains("dark"),
    stored: localStorage.getItem("theme"),
    background: getComputedStyle(document.body).backgroundColor,
  }))),
});
await darkPage.reload({ waitUntil: "domcontentloaded" });
results.push({
  label: "override-survives-reload",
  ...(await darkPage.evaluate(() => ({
    dark: document.documentElement.classList.contains("dark"),
    stored: localStorage.getItem("theme"),
  }))),
});
await dark.close();

const light = await browser.newContext({ colorScheme: "light" });
const lightPage = await inspect(light, "os-light-default");
await light.close();

const storedLight = await browser.newContext({ colorScheme: "dark" });
await storedLight.addInitScript(() => localStorage.setItem("theme", "light"));
await inspect(storedLight, "stored-light-over-os-dark");
await storedLight.close();

const reduced = await browser.newContext({ colorScheme: "dark", reducedMotion: "reduce" });
const reducedPage = await reduced.newPage();
await reducedPage.goto(base, { waitUntil: "domcontentloaded" });
const motion = await reducedPage.evaluate(() => {
  const all = [...document.querySelectorAll("*")];
  const durations = all
    .map((element) => getComputedStyle(element).animationDuration)
    .filter((value) => value && value !== "0s");
  const transitionDurations = all
    .map((element) => getComputedStyle(element).transitionDuration)
    .filter((value) => value && value !== "0s");
  return {
    animations: [...new Set(durations)].slice(0, 8),
    transitions: [...new Set(transitionDurations)].slice(0, 8),
    scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
  };
});
results.push({ label: "reduced-motion", ...motion });
await reduced.close();

await browser.close();
console.log(JSON.stringify(results, null, 2));
