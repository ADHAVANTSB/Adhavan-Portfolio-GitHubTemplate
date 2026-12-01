# Adhavan T S B — Developer Portfolio

A GitHub-inspired personal portfolio for **Adhavan T S B**, a full-stack .NET and Angular developer and data engineer based in Chennai. It includes a profile README, pinned projects, contribution activity, project case studies, technical notes, a dev quiz, discussions, contact, an AI guide and a floating quick-chat widget.

This project is a personalised implementation based on the open-source portfolio by **Emanuele Sgroi**. See [Licence and attribution](#licence-and-attribution).

## Stack

- Next.js 16 App Router, React 18, Tailwind CSS 3
- Local content adapter by default; optional Contentful CMS
- Prisma + PostgreSQL/Supabase for discussions and AI quota (optional)
- OpenAI-compatible AI endpoint (optional)
- EmailJS + reCAPTCHA contact form (optional)
- Playwright checks for routes, interactions, theme and reduced motion

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. To use another port:

```bash
node node_modules/next/dist/bin/next dev -p 3100
```

The scripts call Node binaries directly because this project was developed in an environment where npm bin shims were unavailable. `npm run dev` works the same way.

Production build:

```bash
npm run build
npm start
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Profile sidebar, README, pinned projects, real contribution snapshot and word-art toy |
| `/portfolio` | Project list/grid, search/filter, sort, random project, AI shortcut |
| `/portfolio/[slug]` | Project detail, rich README, stack, gallery empty state, share links |
| `/writings` | Technical notes and academic-paper section |
| `/writings/[slug]` | Article, table of contents, sharing, related reading |
| `/dev-quiz` | Topic selection, question count, quiz, score and review |
| `/discussions` | Threaded GitHub-style comments with replies and reactions |
| `/contact` | Contact form and verified direct links |
| `/manupilot` | Full-page ATSB AI chat with attachments and quota |
| `/about-this-website` | Docs-style build notes, navigation and credits |
| `/api/*` | Comments, AI streaming, quota, keepalive and reCAPTCHA verification |
| `/sitemap.xml` | Generated sitemap |

## Content and data

All default content lives in **`src/data/localContent.js`** in the same field shapes the original Contentful components expect. Edit that file to change profile details, projects, notes, discussions copy or AI instructions.

- Articles are Markdown converted to Contentful rich text by `src/data/richText.js`.
- The contribution chart uses the real public snapshot in `src/data/contributions.json` (364 days, 86 contributions, fetched 1 December 2026). It is a snapshot, not live data. The Word art mode is explicitly a visual toy.
- Project covers are original abstract illustrations, not product screenshots. No project screenshots are published, so the gallery shows an honest empty state.
- Verified links only: email `adhavan955@gmail.com`, GitHub `ADHAVANTSB`, LinkedIn `adhavan-tsb`.

### Optional Contentful mode

Set `CONTENTFUL_SPACE_ID` and `CONTENTFUL_ACCESS_TOKEN` to read the same content types from Contentful. If either is missing, the local adapter is used. Once Contentful is configured, a fetch failure is shown as an error rather than silently replaced with local data.

## Integrations and configuration

Copy `.env.example` to `.env.local` and fill only what you need. Without credentials the site stays usable and shows an honest configuration state instead of pretending an action succeeded.

| Feature | Variables | Behaviour when absent |
| --- | --- | --- |
| Content | `CONTENTFUL_SPACE_ID`, `CONTENTFUL_ACCESS_TOKEN`, `CONTENTFUL_ENVIRONMENT` | Local content adapter |
| Discussions / quota DB | `DATABASE_URL` | In-memory store; resets on restart |
| Signed quota cookie | `SIGNING_SECRET` | Random per-process secret; quota identity resets on restart |
| Comments admin | `ADMIN_TOKEN` | Client cannot set author/top-comment flags |
| AI guide | `OPENAI_API_KEY`, optionally `OPENAI_BASE_URL`, `OPENAI_MODEL` | AI endpoints return 503 with `configured:false` |
| Contact | EmailJS + reCAPTCHA variables below | Form disabled with a direct-email notice |
| Site URL | `NEXT_PUBLIC_BASE_URL` | `http://localhost:3000` for metadata, sitemap and share links |
| Analytics | `NEXT_PUBLIC_VERCEL_ANALYTICS` | Analytics disabled |

Contact variables:

```dotenv
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=
RECAPTCHA_SECRET_KEY=
```

AI quota is 30 messages per 3 hours. With a database, rows are stored through Prisma; otherwise the fallback Map is process-local. The keepalive cron in `vercel.json` only queries the database when `DATABASE_URL` is configured.

## Accessibility, theme and motion

- Semantic headings, skip link, visible focus styles, labelled icon controls, native tooltips.
- System theme by default, with a manual light/dark override persisted in `localStorage`. A pre-paint script prevents a white flash in dark mode.
- Self-hosted Poppins through `next/font`; no render-blocking Google Fonts request.
- `prefers-reduced-motion` disables non-essential animation and smooth scrolling.
- Responsive down to 360px; mobile navigation and horizontally scrollable code blocks.

## Verification

```bash
node scripts/final-smoke.mjs
node scripts/fork-interaction-check.mjs
node scripts/theme-motion-check.mjs
```

`final-smoke` checks 11 routes at 1440 and 390 for status, h1, overflow, broken images, console errors and loading states. The interaction suite covers search, language switch, portfolio filters, project tabs, quiz, discussions API, contact configuration, AI 503, About links and 404. Theme/motion checks cover system preference, persisted override and reduced motion.

Results from the final local production build are recorded in [`docs/TESTING.md`](docs/TESTING.md). Lighthouse results are recorded there after the final run.

## Deployment

### Full app (Node host)

1. Set `NEXT_PUBLIC_BASE_URL` to the production URL.
2. Add the optional integration variables you intend to use.
3. Run `npm run build` and deploy the Next.js app (Vercel or any Node host).
4. For persistent discussions and quota, apply the Prisma schema to PostgreSQL:

```bash
node node_modules/prisma/build/index.js generate
node node_modules/prisma/build/index.js db push
```

### GitHub Pages (static preview)

The included workflow publishes a static export for this repository:

<https://adhavantsb.github.io/Adhavan-Portfolio-GitHubTemplate/>

Push to `main` to trigger it. `npm run build:pages` sets the repository base path, omits API routes and writes `out/`. The static export keeps the full interface, but server-backed discussions, AI, contact delivery and quota cannot run there. The contact form stays disabled with an honest notice; existing discussion seed data is shown; AI requests fail with the configured unavailable state. Use a Node host if you need those integrations.

## Licence and attribution

This project is distributed under the **Custom Portfolio License (CPL) v1.0**. The original `LICENSE` file is retained.

It is based on code by **Emanuele Sgroi**:
<https://github.com/Emanuele-Sgroi/emanuelesgroi.com>

The implementation, content, branding, project data and generated assets have been adapted for Adhavan T S B. No personal screenshots, branding or content from the original author are included. This site is not affiliated with GitHub, Microsoft, TechStar or the original author.
