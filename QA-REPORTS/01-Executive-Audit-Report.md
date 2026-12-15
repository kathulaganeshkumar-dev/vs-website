# 01 — Executive Audit Report

**Website:** https://vs-website-gamma.vercel.app/  
**Business:** Varun Systems (Hyderabad, Telangana, India)  
**Audit Date:** 2026-12-15  
**Base Commit Reviewed:** `71d406b` (`main`, synced with `origin/main`)

---

## 1. Executive Summary

A full 17-phase QA, UI/UX, functional, responsive, accessibility, SEO, performance, security, load, and deployment-readiness audit was performed on the Varun Systems corporate website — both against the live deployment (`https://vs-website-gamma.vercel.app/`) and the local Vite + React + TypeScript project (`dist/`).

While the live site rendered and passed basic navigation flows, **deep inspection uncovered 12 concrete defects**, including:
- **Production CSP blocking Google Fonts (`QA-001`, High):** `index.html` relied on an inline `onload="this.media='all'"` handler blocked by `vercel.json`'s `script-src 'self'` CSP, producing a console error on every page load and preventing `Lexend` and `Source Sans 3` from loading in production.
- **Severe Subpage CLS (`QA-002`, High):** `<Suspense fallback={null}>` shifted `<SiteFooter />` across the viewport on `/products`, `/services/*`, and `/contact` (`CLS 0.366` vs `0.1` target).
- **Accessibility Violations (`QA-003`–`QA-006`, High/Medium):** Initial `Tab` bypassed `.skip-link`; footer/contact phone links failed WCAG 2.2 SC 2.5.8 `target-size` (`19–23px` height); product and service scope cards failed WCAG 2.5.3 `label-content-name-mismatch`; non-interactive carousel tracks failed `scrollable-region-focusable`.
- **SEO, Media, Copy & Contrast Issues (`QA-007`–`QA-012`):** Mobile hero text contrast over bright server-rack slides, internal `"newer company profile"` / `"confirmed project details"` authoring notes in customer copy, trailing-slash metadata falling back to 404 `noindex`, duplicate product image reuse, and oversized image payloads (`4.36 MB` initial Home transfer).

All **12 identified defects (`QA-001`–`QA-012`) were fixed and re-verified** against fresh production builds (`dist/`).

---

## 2. Quantitative Audit Metrics

| Metric | Result |
|---|---|
| **Total Unique Routes Verified** | **24 routes** (6 main pages, 15 service detail pages, 2 trailing-slash routes, 1 unknown 404 route) |
| **Unit & Data Integrity Tests (`vitest`)** | **6 / 6 passed** (`tests/unit/site.test.ts`) |
| **HTML5 Markup Validation (`html-validate`)** | **Passed** (`0` errors, `0` warnings on `index.html`) |
| **Playwright E2E & Accessibility Suite** | **18 / 18 passed** (`tests/navigation.spec.ts` + `tests/audit-regression.spec.ts`) |
| **Responsive Matrix (`12 viewports × 8 pages + 6 mobile menu tests`)** | **102 / 102 passed** (`0` horizontal overflows, `0` clipped elements, `0` offscreen arrows) |
| **Functional Enquiry Journeys** | **27 / 27** product enquiries, **15 / 15** service CTAs, **15 / 15** scope card links, **3 / 3** form edge-case suites passed |
| **Post-Fix `axe-core` WCAG 2.2 AA Scan (24 routes)** | **0 violations** (down from 30+ serious violations per page before fixes) |
| **Post-Fix CSP Console Errors (24 routes)** | **0 errors** (simulated `vercel.json` CSP headers) |
| **Issues Identified / Fixed / Remaining** | **12 identified / 12 fixed / 0 critical or high remaining** |

---

## 3. Domain Assessments

- **Security:** `0` dependency vulnerabilities (`pnpm audit`), HTTPS `308` redirect active, strict HTTP security headers (`HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, tightened `'self'` CSP), `0` XSS sinks, and `0` secrets in frontend bundles. See [06-Security-Audit.md](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/QA-REPORTS/06-Security-Audit.md).
- **Performance:** Subpage CLS improved from **`0.366` → `0.036` (`/products`, `/contact`) and `0.065` (`/services/cctv-and-surveillance`)**; Home transfer weight dropped **`4,358 KB → 3,540 KB` (`-818 KB`)**. Local lab Lighthouse scores reached **Accessibility 100 / Best Practices 100 / SEO 100** across all 4 tested routes and **Performance 85–95**. See [07-Performance-Audit.md](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/QA-REPORTS/07-Performance-Audit.md).
- **Accessibility:** All automated `axe-core` WCAG 2.2 AA failures (`target-size`, `label-content-name-mismatch`, `scrollable-region-focusable`) and initial skip-link focus bypass resolved. One owner-requested exception (`BrandLogoMarquee` continuous animation under `prefers-reduced-motion: reduce`) is documented. See [09-Accessibility-Audit.md](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/QA-REPORTS/09-Accessibility-Audit.md).
- **SEO:** **100 / 100** Lighthouse SEO across all audited routes, valid `robots.txt` and `sitemap.xml`, `["Organization", "LocalBusiness"]` JSON-LD, normalized trailing slashes, and `noindex, nofollow` on 404. See [08-SEO-Audit.md](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/QA-REPORTS/08-SEO-Audit.md).

---

## 4. Final Deployment-Readiness Decision

**Status:** **READY FOR PRODUCTION** (pending your authorization to commit/push local changes to GitHub and deploy the updated build to Vercel so `https://vs-website-gamma.vercel.app/` receives all 12 verified fixes).  
See [12-Final-Deployment-Readiness.md](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/QA-REPORTS/12-Final-Deployment-Readiness.md) for complete evidence and sign-off items.
