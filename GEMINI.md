# Georgia Demolition & Removal — Project Context (`GEMINI.md`)

## Tech Stack
- **Framework**: Astro `^6.3.1` (`output: 'static'`, `trailingSlash: 'always'`, `site: 'https://georgiademolitionandremoval.com'`)
- **UI & Islands**: `@astrojs/react` `^5.0.3` (React `^19.2.5`), `lucide-react` `^0.503.0`, `motion` `^12.38.0`
- **Styling**: Tailwind CSS `4.1.4` via `@tailwindcss/vite`, design tokens and utility classes in `src/styles/global.css` (`Outfit` headings, `Inter` body, `#C41C1C` primary red, `#F5F3EF` warm neutral)
- **SEO & Media**: `@astrojs/sitemap` `^3.7.2`, `sharp` `^0.34.5`
- **Testing & Type Checking**: TypeScript `^6.0.3`, `@astrojs/check` `^0.9.10`, Vitest `^4.1.6`
- **Hosting**: Cloudflare Pages (`wrangler.toml`, build output `dist/`, routing overrides in `public/_redirects`)
- **Runtime Requirement**: Node.js `>=22.12.0`

## Key Commands
- `npm install` / `npm ci` — Install dependencies (required if `node_modules/` is absent)
- `npm run dev` — Start local Astro dev server (`localhost:4321`)
- `npm run build` — Run `astro check && astro build` (outputs static HTML & sitemaps to `dist/`)
- `npm run preview` — Preview built `dist/` locally
- `npx vitest run` — Run unit tests (e.g., `src/data/site.test.ts`)

## Directory Architecture
- `src/data/` — Canonical site data:
  - `site.ts` — Business details, contact (`(888) 643-4199`), GHL form IDs (`ghlFormId`, optional `ghlShortFormId`), GTM/GA4 IDs, optional `PUBLIC_GOOGLE_MAPS_EMBED_KEY` (unverified street/rating fields removed)
  - `services.ts` — `mainServices: MainService[]` (5 categories, 40 `SubService` entries), `serviceScopeNotes` (included vs. excluded quote boundaries), and `WAVE1_PRUNED_SUBSERVICES` (`5` zero-click micro-matrix slugs pruned on Tier B)
  - `services/common-content.ts` — Shared cost factors, timeline phases, safety, waste, prep, and equipment sections (`getContentForService(slug)`)
  - `services/sitework.ts` — Tailored content overrides for Land Clearing (`specialized-demolition/site-clearing-land-preparation`) and Excavation (`ancillary-demolition/excavation-services`)
  - `services/local-context.ts` — Deterministic city-specific copy builders (`buildLocalParagraph`, `buildLocalChallenges`, `buildAreasServed`, `buildLocalFaqs`)
  - `locations.ts` — 576 Georgia cities/communities across 159 verified unique counties (McDuffie normalized; boilerplate `"Local Customer"` quotes removed; regional Georgia EPD watershed notes)
  - `combinations.ts` — Curated city + service-category overrides (75 entries)
  - `demolitionNews.ts` — Static industry news items rendered on city pages
  - `costs.ts` — Interactive calculator presets (`6` project types) & detailed Georgia cost guide datasets (`6` routes)
  - `permits.ts` — Official Georgia regulatory datasets (`4` routes: EPD NESHAP/GEOS, Georgia 811, Erosion/Stream Buffers, DPH Septic & 11 Coastal CRD counties)
  - `trust.ts` — Credentials verification (`credentialsFaqs`, `credentialCheckpoints`, `preWorkPaperwork`) & Georgia C&D disposal datasets (`disposalStreams`, `excludedDisposalMaterials`)
- `src/layouts/BaseLayout.astro` — Global `<head>` (single GTM `GTM-M27HJLC5` firing GA4 `G-EV30N2T3BG`, with client-side Pakistan `Asia/Karachi` + `?internal_dev=1` internal traffic exclusion before telemetry fires, plus direct `gtag` fallback when `gtmId` is empty), canonical URLs (omitted when `noindex` is true, e.g., `404.html`), `rawTitle` + `noindex` support + truncation (`<= 60` chars), JSON-LD schemas (`Organization`, `BreadcrumbList`, `schemaOverride`), mobile sticky quick-contact bar (`#mobile-sticky-bar`) + `phone_click` `dataLayer` tracker, `<main>` wrapper
- `src/components/` — `Header.astro` (desktop 2-column sub-services flyout + mobile accordions + Costs/Permits/Credentials links), `Footer.astro`, `ContactForm.astro` (GoHighLevel embed with `formId` override support), `CTASection.astro`, `SiteworkDetails.astro`, `CostCalculator.tsx` (React island), `FAQAccordion.tsx`, `AnimatedIcon.tsx`
- `src/pages/` — Static & programmatic routes:
  - `costs/index.astro`, `costs/[slug].astro`
  - `permits/index.astro`, `permits/[slug].astro`
  - `services/index.astro`, `services/[category].astro`, `services/[category]/[service].astro`
  - `locations/index.astro`, `locations/[city].astro`, `locations/[city]/[service]/index.astro`, `locations/[city]/[service]/[subservice].astro` (Wave 1 prunes `WAVE1_PRUNED_SUBSERVICES` on Tier B; `30` impression URLs 301-redirected to parent categories in `public/_redirects`)
  - Static pages: `index.astro`, `about.astro`, `contact.astro`, `faqs.astro`, `credentials.astro`, `disposal.astro`, `privacy-policy.astro`, `terms-and-conditions.astro`, `404.astro`
- `public/` — Static images (`public/images/`), `robots.txt` (explicit AI crawler allowances), `llms.txt`, `_redirects`, `_headers` (Cloudflare Pages security + cache headers)
- `functions/` — Cloudflare Pages Functions (`north-carolina/[[path]].js`, `south-carolina/[[path]].js` returning `HTTP 410 Gone` + `X-Robots-Tag: noindex, nofollow` for legacy out-of-state URLs)
- `astro.config.mjs` — Segmented XML sitemap (`core`, `services`, `places`, `matrix`, `entryLimit: 500`)

## Routing & Programmatic SEO Conventions
- **Trailing slashes**: Always use trailing slashes (`trailingSlash: 'always'`) on internal links and canonical paths.
- **4-Tier Location Pruning** (by `location.population`):
  - **Tier A (`>= 50,000`, 20 cities)**: `/locations/[city]/` only (deep inline service overview & cost guide; no child service/sub-service routes).
  - **Tier B (`10,000–49,999`, 91 cities)**: `/locations/[city]/` + `/locations/[city]/[service]/` + `/locations/[city]/[service]/[subservice]/`.
  - **Tier C (`2,000–9,999`, 182 cities)**: `/locations/[city]/` + `/locations/[city]/[service]/` (no sub-service pages).
  - **Tier D (`< 2,000`, 283 locations)**: `/locations/[city]/` only.
- **Adding Services Impact**:
  - Adding 1 `SubService` under an existing `MainService` creates 1 statewide page + 91 Tier B city sub-service pages (92 pages total).
  - Adding a new `MainService` category requires updating hardcoded `categoryImages` maps in `src/pages/services/[category].astro` and `src/pages/services/[category]/[service].astro`, plus reviewing grid columns and `BaseLayout.astro` `serviceType` schema.
- **Resolved Constraints**:
  - `public/_redirects` sub-service-to-category 301 overrides removed so `/services/<category>/<subservice>/` routes resolve cleanly (`200`).
  - Duplicate GTM/GA4 snippets removed from `Header.astro`; `BaseLayout.astro` is the single global injection point.
  - Cloudflare zone `faf7f65ca5b73b894d88a998fac958c6` live config updated (`always_use_https: "on"`, HSTS enabled, `is_robots_txt_managed: false`, `bot_preference_sync_enabled: false` so AI bots are unblocked).
