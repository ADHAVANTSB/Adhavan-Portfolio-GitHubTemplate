# Testing and verification

Measured on 2 December 2026 against the local production build. Environment: Windows, Node 22.16.0, Next.js 16.1.1, Chrome (system channel via Playwright), app served on `http://localhost:3100`.

## Build and static checks

| Check | Command | Result |
| --- | --- | --- |
| Type/lint | `npm run lint` | Pass — 0 errors, 11 non-blocking warnings |
| Production build | `npm run build` | Pass — 28 app routes, Prisma Client generated |
| Prisma schema | `node node_modules/prisma/build/index.js generate` | Pass |

Warnings are limited to hook dependency lists in the inherited chat, contact, quiz and reply components, plus one plain `<img>` preview in the attachment flow. They do not block the build.

## Browser routes

Checked at **1440 px desktop** and **390 px mobile** in production mode:

| Route | Status | Checks |
| --- | --- | --- |
| `/` | 200 | One h1, no overflow, contribution grid 364 cells, word-art mode 364 cells |
| `/portfolio` | 200 | List/grid toggle, search, tag filter, clear filter, ask-AI button |
| `/portfolio/dial-care` | 200 | Tabs, private source state, empty screenshot state, share links |
| `/writings` | 200 | Blog cards, dates, links |
| `/writings/jwt-authentication-in-aspnet-core-a-working-checklist` | 200 | Article, code block scrolling, TOC anchors |
| `/dev-quiz` | 200 | Topic selection, five-question run, answer feedback, result screen |
| `/discussions` | 200 | Seeded thread loads, comment composer, API POST |
| `/contact` | 200 | Honest missing-integration notice, disabled submit, verified mailto |
| `/manupilot` | 200 | AI page shell and disabled/unconfigured state |
| `/about-this-website` | 200 | Docs navigation, real hashes, CPL credit, no empty links |
| `/this-page-does-not-exist` | 404 | Custom 404 with working recovery links |

The route smoke suite reported **no broken images, no page errors, no horizontal overflow and exactly one h1 per page**. The interaction suite reported **39/39 checks passed**.

## Behaviour checks

- **Theme:** system dark on first load, system light on first load, persisted manual override, reload persistence, and correct `color-scheme`.
- **Reduced motion:** with `prefers-reduced-motion: reduce`, animation and transition durations collapse to `0.01 ms` and smooth scrolling is disabled.
- **Fonts:** zero requests to Google Fonts; Poppins is self-hosted through `next/font`.
- **Search:** `/` shortcut opens the command dialog; project results navigate correctly.
- **Language:** EN/IT switch updates navigation and `<html lang>`, and persists through the language cookie.
- **Portfolio:** list/grid state has `aria-pressed`; filters combine correctly; mobile ask-AI control opens the quick chat.
- **Quiz:** topic selection → question count → questions → result/score works with the Adhavan question bank.
- **Discussions:** GET returns seeded comments; POST validates and returns 201; in-memory mode resets when the server restarts.
- **Contact:** without EmailJS/reCAPTCHA keys the form is disabled and explains how to email directly; it never shows a fake success.
- **AI:** without `OPENAI_API_KEY` the API returns HTTP 503 with `configured: false`; the UI preserves its configuration state.
- **About:** no `href="#"` links, documentation anchors resolve, and the visible licence credit is present.
- **404:** returns HTTP 404 with home, projects and contact recovery links.

## Lighthouse

Desktop Lighthouse is run on the production server. Scores are recorded here after the final run.

| Route | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| `/` | pending | pending | pending | pending |
| `/portfolio` | pending | pending | pending | pending |
| `/portfolio/dial-care` | pending | pending | pending | pending |

## Known limits

- Contentful is optional. With no Contentful credentials the site uses `src/data/localContent.js`; this is the intended local mode.
- PostgreSQL is optional. Without `DATABASE_URL`, discussions and AI quota use process-local memory. They reset on restart and are not shared between instances.
- EmailJS/reCAPTCHA and OpenAI are optional. Their configuration states are explicit; no message is sent or generated without credentials.
- Contribution data is a real snapshot fetched from GitHub on 2026-12-01 (364 days, 86 contributions), not a live feed.
- Project covers are original abstract artwork, clearly not product screenshots. No verified application screenshots were available, so the gallery shows an honest empty state.
- Lighthouse results vary on a loaded local machine; only measured values are recorded, never estimated ones.
