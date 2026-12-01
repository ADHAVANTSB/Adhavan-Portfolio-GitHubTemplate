import { chromium } from "playwright";

const base = "http://localhost:3100";
const results = [];
const consoleErrors = [];
const pageErrors = [];
const check = (name, ok, detail = "") => results.push({ name, ok: Boolean(ok), detail });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: "dark" });
await context.addInitScript(() => window.sessionStorage.setItem("hasShownGreetingPopup", "true"));
const page = await context.newPage();
page.on("console", (m) => {
  const text = m.text();
  // A 404 document intentionally requests one missing URL; ignore that resource log.
  if (m.type() === "error" && !/404 \(Not Found\)|status of 404/i.test(text)) {
    consoleErrors.push(`${page.url()} :: ${text}`);
  }
});
page.on("pageerror", (e) => pageErrors.push(`${page.url()} :: ${e.message}`));

const go = async (path) => {
  const res = await page.goto(base + path, { waitUntil: "load" });
  await page.waitForTimeout(3500);
  return res?.status();
};

try {
  // AI API honest configuration state
  let res = await context.request.post(`${base}/api/manupilot`, { data: { messages: [{ role: "user", content: "Hello" }] } });
  let body = await res.json().catch(() => ({}));
  check("AI API returns honest 503 without OPENAI_API_KEY", res.status() === 503 && body.configured === false, `${res.status()} ${body.error || ""}`);

  res = await context.request.get(`${base}/api/comments`);
  body = await res.json().catch(() => null);
  check("Comments API returns seeded thread", res.ok() && Array.isArray(body) && body.length > 0, `${res.status()}`);

  // Home + word art
  check("Home loads", (await go("/")) === 200);
  check("Home has a single h1", (await page.locator("h1").count()) === 1);
  const activityCells = await page.locator(".grid-chart .square-chart").count();
  check("Contribution activity grid renders 364 cells", activityCells === 364, `cells=${activityCells}`);
  await page.getByRole("button", { name: /word art/i }).click();
  await page.getByText(/not contribution data/i).waitFor({ timeout: 8000 }).catch(() => {});
  const toyCells = await page.locator(".grid-chart .square-chart").count();
  check("Word art mode renders a 364-square toy", toyCells === 364 && (await page.getByText(/not contribution data/i).count()) > 0, `cells=${toyCells}`);

  // Search shortcut
  await page.keyboard.press("/");
  await page.waitForTimeout(400);
  const searchInput = page.getByPlaceholder(/Search this website/i);
  check("Slash shortcut opens search", await searchInput.isVisible().catch(() => false));
  await searchInput.fill("Dial Care");
  await page.waitForTimeout(500);
  await page.getByRole("option", { name: /Dial Care/i }).first().click();
  await page.waitForTimeout(1200);
  check("Search result navigates to project", page.url().includes("/portfolio/dial-care"), page.url());

  // Project tabs
  await page.getByRole("button", { name: "Screenshots" }).click();
  await page.waitForTimeout(300);
  check("Project screenshots tab shows honest empty state", (await page.getByText(/No screenshots available/i).count()) > 0);
  await page.getByRole("button", { name: "Readme" }).click();
  check("Project readme tab restores content", (await page.getByText(/Overview|Problem|What it is/i).count()) > 0);

  // Portfolio filters and layouts
  check("Portfolio loads", (await go("/portfolio")) === 200);
  await page.getByRole("button", { name: /^grid$/i }).click();
  check("Grid layout button is pressed", (await page.getByRole("button", { name: /^grid$/i }).getAttribute("aria-pressed")) === "true");
  await page.getByRole("button", { name: /^list$/i }).click();
  check("List layout button is pressed", (await page.getByRole("button", { name: /^list$/i }).getAttribute("aria-pressed")) === "true");
  await page.getByRole("combobox").click();
  await page.waitForTimeout(300);
  const tag = page.getByRole("option", { name: "SQL Server", exact: true });
  if (await tag.count()) {
    await tag.first().click();
    await page.waitForTimeout(300);
    check("Technology filter selects a tag", (await page.getByRole("combobox").innerText()).includes("SQL Server"));
    const clear = page.getByRole("button", { name: /clear filter/i });
    check("Filter clear control is labelled", (await clear.count()) > 0);
    if (await clear.count()) await clear.click();
  } else {
    check("Technology filter opens tag list", (await page.getByRole("option").count()) > 0);
  }
  await page.keyboard.press("Escape");
  const ask = page.getByRole("button", { name: /Ask ATSB AI/i }).first();
  await ask.click();
  await page.waitForTimeout(600);
  check("Ask ATSB AI opens quick chat", (await page.locator("text=ATSB AI").count()) > 0);
  await page.keyboard.press("Escape");

  // Language switch
  check("Home reload for language", (await go("/")) === 200);
  await page.locator('button[aria-label^="Change language"]').click();
  await page.waitForTimeout(200);
  await page.getByRole("button", { name: "IT", exact: true }).click();
  await page.waitForTimeout(1800);
  check("Language switch renders Italian nav", (await page.getByText("Benvenuto", { exact: true }).count()) > 0);
  check("Language switch updates html lang", (await page.locator("html").getAttribute("lang")) === "it");
  await page.locator('button[aria-label^="Cambia lingua"], button[aria-label^="Change language"]').click();
  await page.waitForTimeout(200);
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await page.waitForTimeout(1200);

  // Quiz: one topic, default 5 questions, complete it
  check("Quiz loads", (await go("/dev-quiz")) === 200);
  await page.getByRole("button", { name: /^Start Quiz$/i }).click();
  await page.waitForTimeout(500);
  const boxes = page.getByRole("checkbox");
  const boxCount = await boxes.count();
  for (let i = 1; i < boxCount; i++) await boxes.nth(i).click();
  await page.getByRole("button", { name: /^Next$/i }).click();
  await page.waitForTimeout(400);
  check("Quiz number step shows one topic", (await page.locator("text=Total Questions:").count()) > 0);
  await page.getByRole("button", { name: /^Start Quiz$/i }).click();
  await page.waitForTimeout(500);
  check("Quiz starts with five questions", (await page.getByText(/Question 1 of 5/i).count()) > 0);
  for (let i = 0; i < 5; i++) {
    const option = page.locator("button.w-fit.max-w-full").first();
    await option.click();
    await page.waitForTimeout(150);
    const next = i === 4 ? page.getByRole("button", { name: /^Finish$/i }) : page.getByRole("button", { name: /^Next$/i });
    await next.first().click();
    await page.waitForTimeout(350);
  }
  check("Quiz reaches results", (await page.getByText(/Your Results/i).count()) > 0);
  check("Quiz exposes score", (await page.getByText(/out of/i).count()) > 0);

  // Discussions load and API write
  check("Discussions loads", (await go("/discussions")) === 200);
  check("Discussions shows seeded comment", (await page.getByText(/Welcome to the discussion/i).count()) > 0);
  res = await context.request.post(`${base}/api/comments`, { data: { name: "Test Reader", content: "Automated check — this comment is stored in the local in-memory fallback." } });
  check("Comments API accepts a valid comment", res.ok(), `${res.status()}`);
  res = await context.request.get(`${base}/api/comments`);
  body = await res.json().catch(() => ({}));
  check("New comment is returned by the API", Array.isArray(body) && body.some((c) => c.name === "Test Reader"));

  // Contact honest config state
  check("Contact loads", (await go("/contact")) === 200);
  check("Contact shows missing-integration notice", (await page.getByText(/not configured|not been configured/i).count()) > 0);
  const send = page.getByRole("button", { name: /Send Message/i });
  check("Contact submit is disabled without keys", await send.isDisabled().catch(() => false));

  // AI page config state and quick chat entry
  check("AI page loads", (await go("/manupilot")) === 200);
  check("AI page exposes configuration state", (await page.getByText(/not configured|Add OPENAI_API_KEY/i).count()) > 0 || (await page.locator("textarea").count()) > 0);

  // About links and credit
  check("About page loads", (await go("/about-this-website")) === 200);
  check("About keeps source credit", (await page.getByText(/Based on code by Emanuele Sgroi/i).count()) > 0);
  const emptyAnchors = await page.locator('a[href="#"]').count();
  check("About has no empty hash links", emptyAnchors === 0, `empty=${emptyAnchors}`);
  const firstNav = page.locator('nav a[href^="#"]').first();
  check("About navigation links have real hashes", (await page.locator('a[href^="#"]').count()) > 0);

  // 404
  check("404 route returns 404", (await go("/this-page-does-not-exist")) === 404);
  check("404 page offers a way home", (await page.getByRole("link", { name: /back home|home/i }).count()) > 0);
} catch (e) {
  results.push({ name: "Unhandled test failure", ok: false, detail: e.message });
}

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed\n`);
for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `  [${r.detail}]` : ""}`);
if (consoleErrors.length) console.log(`\nConsole errors (${consoleErrors.length}):\n${consoleErrors.slice(0, 10).join("\n")}`);
if (pageErrors.length) console.log(`\nPage errors (${pageErrors.length}):\n${pageErrors.slice(0, 10).join("\n")}`);
process.exit(failed.length || consoleErrors.length || pageErrors.length ? 1 : 0);
