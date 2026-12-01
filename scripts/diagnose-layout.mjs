import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
const blog = await mobile.newPage();
await blog.goto(`${base}/writings/jwt-authentication-in-aspnet-core-a-working-checklist`, { waitUntil: "domcontentloaded" });
await blog.waitForTimeout(3000);
console.log("blog", await blog.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const wide = [...document.querySelectorAll("body *")]
    .filter((el) => el.scrollWidth > vw + 1 || el.getBoundingClientRect().width > vw + 1)
    .slice(0, 30)
    .map((el) => ({
      tag: el.tagName,
      cls: (el.className || "").toString().slice(0, 100),
      rect: Math.round(el.getBoundingClientRect().width),
      scroll: el.scrollWidth,
      display: getComputedStyle(el).display,
      overflowX: getComputedStyle(el).overflowX,
      text: el.textContent.trim().slice(0, 50),
    }));
  return { vw, body: document.body.scrollWidth, html: document.documentElement.scrollWidth, wide };
}));

await blog.goto(`${base}/about-this-website`, { waitUntil: "domcontentloaded" });
await blog.waitForTimeout(3000);
console.log("about", await blog.evaluate(() => ({
  h1: document.querySelectorAll("h1").length,
  overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  links: [...document.querySelectorAll('a[href="#"], a:not([href])')].map((a) => a.outerHTML.slice(0, 220)).slice(0, 25),
  unnamed: [...document.querySelectorAll("button, a")].filter((el) => {
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || el.getBoundingClientRect().width === 0) return false;
    return !el.textContent.trim() && !el.getAttribute("aria-label") && !el.getAttribute("title") && !el.querySelector("img[alt]");
  }).map((el) => el.outerHTML.slice(0, 220)).slice(0, 10),
})));

await mobile.close();
await browser.close();
