# Nexora website — 3 design proposals (React + Vite + Express)

Placeholder brand: **Nexora**. Replace with the client's details in `web/src/shared/data/site.ts`.

```
rana/
├── web/                 React 19 + TypeScript + Vite 6 + React Router 7 + Tailwind CSS v3 — all 3 designs
├── api/                 Express 5 mail API (TypeScript, Nodemailer) — contact form → email
├── packages/shared/     Zod contact-form schema used by BOTH web and api
├── website-analysis/    Reference site analysis (56 pages)
└── design-mockups/      Original PNG mockups
```

## Quick start

Requires **Node.js 20.12+** (22 LTS recommended).

```bash
# 1. install everything (run at the repo root — npm workspaces)
npm install

# 2. environment files
cp api/.env.example api/.env          # SMTP_* / MAIL_FROM / CONTACT_TO optional — needed only to actually send mail
cp web/.env.example web/.env.local    # VITE_API_URL=http://localhost:5000

# 3. run (two terminals)
npm run dev:api     # http://localhost:5000  (GET /api/health)
npm run dev:web     # http://localhost:3000
```

Open http://localhost:3000 → choose a design. A switcher bar (bottom-left) jumps between the
3 designs on the same page.

| URL | What it is |
|---|---|
| `/` | Design chooser for the client |
| `/design-N` | Home |
| `/design-N/solutions` | Services index |
| `/design-N/solutions/[slug]` | **Service detail template** (6 sample services) |
| `/design-N/contact` | Contact page with the 4-step enquiry form |
| `/design-N/about`, `/team`, `/careers`, … | "Designed after sign-off" placeholder pages (so menu links work) |

`N` = 1 Corporate Clean · 2 Dark Tech · 3 Editorial Modern.

## How it is organised

```
web/
├── index.html                   single HTML page (Vite entry)
├── vite.config.ts               dev server on :3000, "@" alias → src
├── tailwind.config.js           colours + fonts for the 3 designs
└── src/
    ├── main.tsx                 fonts, CSS, <RouterProvider>
    ├── routes.tsx               ALL routes (React Router); each design is lazy-loaded
    ├── pages/                   DesignChooser, NotFound
    ├── designs/design-N/        ALL markup for one design
    │   ├── index.ts             exports Shell, HomePage, SolutionsPage, ServicePage, ContactPage, ComingSoonPage
    │   └── components/          Header, Footer, ContactForm, ui …
    └── shared/                  written once, used by all designs
        ├── data/                site, nav, services, industries, caseStudies, home
        ├── hooks/useContactForm.ts   4-step form logic (react-hook-form + zod)
        ├── lib/api.ts           POST to the Express API (uses VITE_API_URL)
        └── components/          Seo (title/meta), CountUp, DesignSwitcher
```

* **Content** lives only in `shared/data/*`. Add a service → add an object to `services.ts`; `/design-N/solutions/<slug>` works immediately in every design.
* **Menu**: `shared/data/nav.ts` — each dropdown shows 1–2 sample sub-pages (`sub: true`).
* **SEO**: each route sets its own `<title>`/description via `<Seo>` (React 19 puts them in `<head>`). This is a client-rendered SPA, so search engines that don't run JavaScript see only `index.html` — if SEO becomes critical later, add pre-rendering (e.g. `vite-react-ssg`) or move to a framework with SSR.
* **Fonts** are self-hosted via `@fontsource` (no Google Fonts call).
* **Windows Application Control friendly**: no SWC/lightningcss/oxide native binaries. Babel-based React plugin, Tailwind v3 (pure JS) and Rollup's WASM build (`overrides` in the root `package.json`).

## Contact form & API

1. Browser: 4 steps (About you → Industry → What you need → The problem), each step validated with
   the shared Zod schema before moving on.
2. `POST {NEXT_PUBLIC_API_URL}/api/contact` (JSON).
3. API: Helmet, CORS whitelist (`CORS_ORIGIN`), 20 kb body limit, per-IP rate limit, honeypot check,
   **the same Zod schema again** (server-side), then Nodemailer sends:
   * the enquiry to `CONTACT_TO` (Reply-To = visitor, so you can reply directly)
   * an auto-reply to the visitor (`AUTO_REPLY_ENABLED=true`; failure never blocks the enquiry)
4. Field errors from the server are mapped back onto the form and it jumps to the right step.

Responses: `200 {ok:true,message}` · `400 {ok:false,message,errors:{field:msg}}` · `429` rate limited · `500`.

**SMTP examples** (`api/.env`):
* Gmail / Google Workspace: `smtp.gmail.com`, port `587`, `SMTP_SECURE=false`, an **App Password** (not the normal password).
* Zoho: `smtp.zoho.in`, `465`, `SMTP_SECURE=true`.
* AWS SES: `email-smtp.<region>.amazonaws.com`, `587`, SES SMTP credentials; `MAIL_FROM` must be a verified identity.

Mail settings are **optional**: the API always starts (no SMTP check at start-up). If `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` or `CONTACT_TO` is empty, it logs a notice and `POST /api/contact` returns `503` with a friendly message until they are added. Wrong credentials only show up when a form is submitted (logged in the API console, `500` to the browser).

## Scripts

| Root command | Does |
|---|---|
| `npm run dev:web` / `npm run dev:api` | dev servers |
| `npm run build` | builds api (`api/dist`) and web (`web/dist`, static files) |
| `npm run typecheck` | type-checks shared, api and web |
| `npm start -w api` / `npm run preview -w web` | run production builds |

## After the client picks a design (example: design 2)

1. In `web/src/routes.tsx` serve design 2 at `/`: replace the three `designRoutes(...)` lines with `designRoutes('/', D2)` and remove the chooser route + `src/pages/DesignChooser.tsx` + `public/previews`.
2. Set `BASE = ''` in `web/src/designs/design-2/config.ts`; delete `src/designs/design-1` and `design-3`.
3. Remove `<DesignSwitcher />` from `designs/design-2/Shell.tsx`.
4. SEO: remove the `noindex` meta in `web/index.html` and change `public/robots.txt` to `Allow: /`.
5. Build the remaining main pages (About, Team, Life, Careers, Industries, Innovation, How we deliver, Case studies, Blog) and their templates, replacing the `*` placeholder route.

## Deploy to Vercel (two projects from one GitHub repo)

| Vercel project | Root Directory | Framework preset | Environment variables |
|---|---|---|---|
| `nexora-api` | `api` | Express (auto-detected) | `CORS_ORIGIN`, `SMTP_*`, `MAIL_FROM`, `CONTACT_TO`, `AUTO_REPLY_ENABLED`, `COMPANY_NAME` |
| `nexora-web` | `web` | Vite (auto-detected) | `VITE_API_URL` = the API project's URL |

* The API runs as one Vercel Function from `api/src/app.ts` (default export). Its build compiles
  `packages/shared` to JavaScript first (`npm run build` in `api`).
* The website is static (`web/dist`); `web/vercel.json` sends every path to `index.html`.
* `VITE_API_URL` is baked in at build time — redeploy the web project after changing it.
* The rate limiter keeps counts in memory, so on Vercel it is per function instance (a soft limit).

## Other hosting

* **web** is a static site: `npm run build -w web` → upload `web/dist/`. Every path must fall back to `index.html` (`public/_redirects` covers Netlify; for Nginx use `try_files $uri /index.html;`).
* **api** on a VPS / Render / Railway: `npm run build -w api && npm start -w api`. Behind a proxy set `TRUST_PROXY=true`.
