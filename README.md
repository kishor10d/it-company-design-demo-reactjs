# Xcel Tech website (React + Vite + Express)

**Xcel Tech — Innovate. Transform. Excel.** Content comes from the client document
`Xcel_Tech_Website_Content.docx`; all of it lives in `web/src/shared/data/`.

```
rana/
├── web/                 React 19 + TypeScript + Vite 6 + React Router 7 + Tailwind CSS v3 — the website
├── api/                 Express 5 mail API (TypeScript, Nodemailer) — enquiry form → email
├── packages/shared/     Zod enquiry-form schema used by BOTH web and api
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

Open http://localhost:3000.

| URL | Page |
|---|---|
| `/` | Home |
| `/about` · `/team` · `/life` · `/careers` | Who we are (About us, Our team, Life at Xcel Tech, Careers) |
| `/services` | All services + "Our approach" |
| `/services/<slug>` | Service detail (one per entry in `services.ts`) |
| `/contact` | Contact details + business enquiry form |
| `/privacy` · `/terms` | "Coming soon" placeholders until the client supplies the text |

### Three designs for the client review

| Design | Where | Look |
|---|---|---|
| 1 · Corporate (live site) | `/` | red on near-black & white, Plus Jakarta Sans |
| 2 · Dark Tech | `/design-2/...` | indigo → violet on near-black, Space Grotesk + JetBrains Mono |
| 3 · Editorial | `/design-3/...` | rust on cream, Fraunces serif + Inter |

All three have the same pages, content, forms, hidden sections and effects (each in its own colours).
A floating switcher (bottom-left) jumps between them while staying on the same page — turn it off
with `designSwitcher: false` in `web/src/shared/features.ts`. Designs 2 and 3 load only when visited.

Old demo links (`/design-1/...`, `/solutions/...`, `/design-N/solutions/...`, `/home`) redirect to the new URLs.

## How it is organised

```
web/
├── index.html                   single HTML page (Vite entry, title, favicon)
├── public/                      favicon.svg, logo.svg (full logo), logo-mark.svg (icon only)
├── vite.config.ts               dev server on :3000, "@" alias → src
├── tailwind.config.js           colours (d1-* tokens) + font
└── src/
    ├── main.tsx                 fonts, CSS, <RouterProvider>
    ├── routes.tsx               ALL routes (React Router)
    ├── designs/design-N/        ALL page markup for one design (1 = live site, 2, 3 = review copies)
    │   ├── index.ts             exports Shell + the 9 pages the router needs
    │   ├── *Page.tsx            Home, About, Team, Careers, Services, Service, Contact, ComingSoon/NotFound
    │   └── components/          Header, Footer, ui, blocks, forms/formKit, OptionalSections (hidden sections)
    └── shared/
        ├── data/content.ts      page copy: about, vision, mission, values, team, careers, approach, contact
        ├── data/site.ts         company details: name, emails, phone, website, address, socials
        ├── data/services.ts     the 6 services (add one → /services/<slug> works automatically)
        ├── data/nav.ts          header/footer menus
        ├── features.ts          switches for hidden sections (see below)
        ├── hooks/               useContactForm (enquiry), useCareersForm (careers)
        ├── motion/              shared effects (metal text, reveals, marquee, scroll scene…) + per-design colours (themes.css)
        ├── components/forms/    the two forms, written once; each design passes its own styling ("FormKit")
        ├── data/designs.ts      the three designs and their URLs (used by the switcher)
        └── lib/api.ts           POST to the Express API (uses VITE_API_URL)
```

* **Edit text** in `shared/data/*` only — pages handle layout.
* **Life at Xcel Tech photos**: every photo is a placeholder until real ones are added — put the files in
  `web/public/life/` and set `src` on the entries in `shared/data/life.ts` (the caption is the alt text).
  Current job openings go in `openings` in the same file; while it's empty the page shows a "send your resume" note.
* **Still missing from the client:** office address (`site.address`), office hours, social links, leadership
  profiles (`team.members` in `content.ts` — the grid appears automatically), privacy policy and terms text.
  The document also says the service list must be confirmed before publishing.
* **Hidden sections** — built, styled, switched off until there is real content. Turn one on in
  `shared/features.ts` after filling its data: `challengesScene`, `stats`, `industries`, `caseStudies`,
  `testimonials`. Their placeholder data is marked DRAFT in `site.ts`, `industries.ts`, `caseStudies.ts`, `content.ts`.
* **Logo**: the client's official logo (`branding/Xcel Tech Corporate Logo.png`), rendered by
  `shared/components/BrandLogo.tsx` from `web/public/brand/`: the full logo (with tagline) and a compact one
  (without the tagline, for headers), each with a `-light` version for dark backgrounds (navy text turned white,
  mark unchanged). Browser/phone icons: `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`.
  PNG copies for documents and email are in `branding/exports/`.
* **Effects** live once in `shared/motion/` and read their colours from the design's theme class
  (`fx-theme-d1/d2/d3` in `themes.css`). Every animation switches off for visitors who prefer reduced motion.
* **SEO**: each route sets its own `<title>`/description via `<Seo>`. Client-rendered SPA — add pre-rendering
  (e.g. `vite-react-ssg`) if SEO becomes critical. `noindex` stays on until launch (see "Going live").
* **Fonts** are self-hosted via `@fontsource` (Plus Jakarta Sans; Inter, Space Grotesk, Fraunces and JetBrains Mono
  for Designs 2 and 3 — remove those with the designs once the client has chosen).
* **Windows Application Control friendly**: no SWC/lightningcss/oxide native binaries. Babel-based React plugin,
  Tailwind v3 (pure JS) and Rollup's WASM build (`overrides` in the root `package.json`).

## Forms

### Business enquiry (Contact page) → API
1. Fields from the client document: Full name, Company name, Email, Contact number, Service interested in,
   Message, plus a privacy-policy consent box (remove it from `ContactForm.tsx` + the schema if not needed).
2. `POST {VITE_API_URL}/api/contact` (JSON), validated with the shared Zod schema in the browser.
3. API: Helmet, CORS whitelist (`CORS_ORIGIN`), 20 kb body limit, per-IP rate limit, honeypot check,
   **the same Zod schema again** (server-side), then Nodemailer sends:
   * the enquiry to `CONTACT_TO` (Reply-To = visitor, so you can reply directly)
   * an auto-reply to the visitor (`AUTO_REPLY_ENABLED=true`; failure never blocks the enquiry)
4. Field errors from the server are shown next to the right fields.

Responses: `200 {ok:true,message}` · `400 {ok:false,message,errors:{field:msg}}` · `429` rate limited · `503` mail not configured · `500`.

If only the website is hosted (no API), the form shows a friendly error with the email address `info@xceltech.in`.

### Careers form → email app (no backend yet)
Name, Email, Phone, Position, Resume (PDF/DOC/DOCX, max 2 MB), Message, consent. Everything is validated in the
browser; submitting opens the visitor's email app addressed to `HR@xceltech.in` with the details filled in and
asks them to attach the resume. To accept uploads on the server later, add a `/api/careers` endpoint
(multipart) and swap the `submit` function in `web/src/shared/hooks/useCareersForm.ts`.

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

## Going live

0. Once the client has chosen: set `designSwitcher: false` in `shared/features.ts`. To drop the unused designs,
   delete `src/designs/design-2` / `design-3`, their two `designRoutes(...)` lines in `src/routes.tsx`, and the
   extra fonts in `src/main.tsx`. (If the client picks Design 2 or 3, serve it at `/` by changing its
   `designRoutes` base to `''` and its `config.ts` `BASE` to `''`.)
1. Fill the missing content listed above.
2. SEO: remove the `noindex` meta in `web/index.html` and change `public/robots.txt` to `Allow: /`.
3. Set `VITE_API_URL` (web) and the SMTP settings + `CONTACT_TO=info@xceltech.in` (api) if the enquiry form should send mail.

## Deploy to Vercel (two projects from one GitHub repo)

| Vercel project | Root Directory | Framework preset | Environment variables |
|---|---|---|---|
| `xceltech-api` | `api` | Express (auto-detected) | `CORS_ORIGIN`, `SMTP_*`, `MAIL_FROM`, `CONTACT_TO`, `AUTO_REPLY_ENABLED`, `COMPANY_NAME` |
| `xceltech-web` | `web` | Vite (auto-detected) | `VITE_API_URL` = the API project's URL |

* The API runs as one Vercel Function from `api/src/app.ts` (default export). Its build compiles
  `packages/shared` to JavaScript first (`npm run build` in `api`).
* The website is static (`web/dist`); `web/vercel.json` sends every path to `index.html`.
* `VITE_API_URL` is baked in at build time — redeploy the web project after changing it.
* The rate limiter keeps counts in memory, so on Vercel it is per function instance (a soft limit).

## Other hosting

* **web** is a static site: `npm run build -w web` → upload `web/dist/`. Every path must fall back to `index.html` (`public/_redirects` covers Netlify; for Nginx use `try_files $uri /index.html;`).
* **api** on a VPS / Render / Railway: `npm run build -w api && npm start -w api`. Behind a proxy set `TRUST_PROXY=true`.
