import { chromium } from "playwright";
const base = "http://localhost:3100";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true })).newPage();
await page.goto(`${base}/writings/jwt-authentication-in-aspnet-core-a-working-checklist`, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2500);
console.log(await page.evaluate(() => {
  const root = [...document.querySelectorAll("div")].find((el) => el.className?.toString?.() === "w-full max-w-[1020px] flex gap-10");
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const out = [];
  let n;
  while ((n = walker.nextNode())) {
    if (!n.textContent.trim()) continue;
    const r = document.createRange();
    r.selectNodeContents(n);
    for (const rect of r.getClientRects()) {
      if (rect.right > 375) out.push({ text: n.textContent.trim().slice(0, 80), right: Math.round(rect.right), width: Math.round(rect.width) });
    }
  }
  return out.slice(0, 20);
}));
await browser.close();
