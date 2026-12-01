const base = process.env.BASE_URL || "http://localhost:3100";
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
  "/nope",
  "/sitemap.xml",
];

for (const route of routes) {
  const started = Date.now();
  try {
    const response = await fetch(base + route, { redirect: "manual" });
    const body = await response.text();
    const title = body.match(/<title>(.*?)<\/title>/s)?.[1]?.replace(/\s+/g, " ").trim();
    const h1 = body.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1]?.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    console.log(
      `${String(response.status).padEnd(3)} ${String(Date.now() - started).padStart(6)}ms ${String(body.length).padStart(7)} ${route} | ${title || "-"} | ${h1 || "-"}`
    );
  } catch (error) {
    console.log(`ERR ${route} | ${error.message}`);
  }
}
