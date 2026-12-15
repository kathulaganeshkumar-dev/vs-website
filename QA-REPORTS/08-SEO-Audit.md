# 08 — SEO & Search Engine Readiness Audit

**Live Domain Checked:** `https://vs-website-gamma.vercel.app/`  
**Audit Date:** 2026-12-15

---

## 1. Technical & On-Page SEO Checklist

| Check | Status | Details |
|---|---|---|
| Lighthouse SEO Score | **100 / 100** | Verified on `/`, `/products`, `/services/cctv-and-surveillance`, and `/contact` |
| Unique Page Titles (`<title>`) | **PASS** | All 22 routes have distinct, descriptive titles updated dynamically in `RouteEffects` |
| Single `<meta name="description">` | **PASS** | Verified `count === 1` across all 22+ routes |
| Canonical URLs (`<link rel="canonical">`) | **PASS** | Points to `https://vs-website-gamma.vercel.app/<path>`; normalized for trailing slashes |
| Trailing-slash behavior (`/about/`, `/services/.../`) | **FIXED** | `RouteEffects` previously treated `/services/<slug>/` as a 404 (`noindex, nofollow`). Now normalized via `normalizePathname()` |
| 404 Robots Directive | **PASS** | Unknown routes dynamically receive `<meta name="robots" content="noindex, nofollow">` |
| `robots.txt` | **PASS** | Valid at `/robots.txt` (`Allow: /`, `Sitemap: https://vs-website-gamma.vercel.app/sitemap.xml`) |
| XML Sitemap (`/sitemap.xml`) | **PASS** | Contains all 21 primary + service routes using matching canonical origin |
| H1 / Heading Hierarchy | **PASS** | Exactly 1 visible `<h1>` per page; `0` skipped heading levels across all 23 routes |
| Open Graph & Twitter Metadata | **PASS** | `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`, `twitter:card` configured |
| Local Business Structured Data (JSON-LD) | **ENHANCED** | Updated `index.html` JSON-LD `@type` to `["Organization", "LocalBusiness"]` with factual `foundingDate: "2014"`, `areaServed: "Hyderabad, Telangana, India"`, address, email, and phones |
| Internal Links & Image Alt Text | **PASS** | All hero/brand/UI images have appropriate alt attributes (decorative card thumbnails use `alt=""`) |

---

## 2. Findings Fixed

1. **`QA-010` — Trailing-Slash Metadata Bug (`src/App.tsx`):**
   - Previously, visiting `/services/cctv-and-surveillance/` caused `path.split("/").at(-1)` to evaluate to `""`, so `getService("")` returned `undefined` and `RouteEffects` injected `<meta name="robots" content="noindex, nofollow">` and `"Page not found | Varun Systems"` even though React Router rendered the valid service page.
   - **Fix:** Added `normalizePathname()` in [src/App.tsx](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/App.tsx) to strip trailing slashes before resolving metadata and canonical URLs. Verified in `tests/audit-regression.spec.ts` on `/about/` and `/services/cctv-and-surveillance/`.
2. **Meta-Commentary Cleanup for Search Snippets (`src/App.tsx`, `src/pages/*`, `src/data/*`):**
   - Removed `"listed in the Varun Systems company profile"` / `"newer company profile"` phrasing from page meta descriptions and headings so search snippets read cleanly to prospective customers.

---

## 3. Search Engine Indexing Limitations & Recommendations
- **Client-Side SPA Metadata:** Because this is a Vite client-side SPA with `vercel.json` rewriting all paths to `/index.html`, non-JavaScript crawlers that do not execute JS see the homepage's static `<title>`, `<meta name="description">`, and `<link rel="canonical" href="https://vs-website-gamma.vercel.app/">` on subroutes. Modern Googlebot renders JavaScript and executes `RouteEffects`, but social link unfurlers (WhatsApp, LinkedIn, Slack) that do not execute JS will show the homepage's OG preview for shared sub-URLs. Adopting static prerendering (e.g., `vite-ssg` or Vercel build-time route HTML generation) is a recommended future enhancement if per-URL social previews are needed.
- **Google Search Console & Custom Domain:** Search indexing status cannot be verified without Google Search Console access. Additionally, `company.website` displays `www.varunsystems.in`, while the active site is hosted on `https://vs-website-gamma.vercel.app/` (earlier audit recorded `www.varunsystems.in` returning HTTP 403). When `varunsystems.in` is pointed to Vercel, canonical/sitemap/OG URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` should be updated to the custom domain.
