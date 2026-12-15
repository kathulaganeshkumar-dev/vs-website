# 06 — Security Audit Report

**Target:** Varun Systems Corporate Website (`https://vs-website-gamma.vercel.app/` & local workspace)  
**Audit Date:** 2026-12-15  
**Scope:** Static source code scan, dependency audit (`pnpm audit`), HTTP security headers (`vercel.json` & live Vercel responses), HTTPS enforcement, CSP runtime behavior, form safety, and configuration/secret exposure checks. (Destructive or intrusive production penetration tests were intentionally excluded per authorization boundaries.)

---

## 1. Security Summary

| Category | Status | Details |
|---|---|---|
| Dependency vulnerabilities (`pnpm audit`) | **PASS** | `0` known vulnerabilities (`info: 0`, `low: 0`, `moderate: 0`, `high: 0`, `critical: 0`) |
| HTTPS & HTTP→HTTPS Redirect | **PASS** | `http://vs-website-gamma.vercel.app/` returns `308 Permanent Redirect` to `https://vs-website-gamma.vercel.app/` |
| HSTS (`Strict-Transport-Security`) | **PASS** | `max-age=63072000; includeSubDomains; preload` present on live responses |
| Frame & MIME protections | **PASS** | `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'` |
| Referrer & Permissions policies | **PASS** | `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()` |
| XSS / Injection sinks in `src/` | **PASS** | Zero occurrences of `dangerouslySetInnerHTML`, `innerHTML`, `eval()`, `new Function()`, or unsafe `target="_blank"` |
| Secrets / Env exposure in frontend | **PASS** | Pure static client-side SPA; no API keys, tokens, or secrets embedded in `src/` or `dist/` |
| Content-Security-Policy (CSP) | **FIXED** | Live `index.html` inline `onload="this.media='all'"` violated `script-src 'self'`; fixed by self-hosting fonts and removing inline event handlers + tightening `vercel.json` CSP |

---

## 2. Findings & Remediation

### `QA-001` (HIGH — Functional/CSP Misconfiguration): Inline Event Handler Blocked by Production CSP
- **Evidence (Before Fix):** Crawling all 23 routes on `https://vs-website-gamma.vercel.app/` recorded a CSP violation console error on every page load:
  > `Executing inline event handler violates the following Content Security Policy directive 'script-src 'self''.`
- **Root Cause:** [index.html](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/index.html) used `<link rel="stylesheet" href="https://fonts.googleapis.com/..." media="print" onload="this.media='all'" />`, while [vercel.json](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/vercel.json) enforces `script-src 'self'` without `'unsafe-inline'`. As a result, the inline `onload` handler was blocked in production and the `Lexend` / `Source Sans 3` stylesheets remained stuck on `media="print"`.
- **Fix Applied:**
  1. Installed `@fontsource/lexend` and `@fontsource/source-sans-3` and imported them in [src/main.tsx](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/main.tsx).
  2. Removed the external Google Fonts `<link>` and inline `onload` handler from [index.html](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/index.html).
  3. Tightened [vercel.json](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/vercel.json) CSP to remove external Google Fonts origins:
     `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; media-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self' mailto:`
- **Verification:** Re-crawled 24 routes against `vite preview` with the updated `vercel.json` CSP injected via Playwright route interception: **`0` CSP errors, `0` console errors**, and `document.fonts` confirmed both `Lexend` and `Source Sans 3` loaded.

### Configuration & Architecture Notes (Informational)
- **Form Submission Model:** [EnquiryForm.tsx](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/components/EnquiryForm.tsx) does not transmit or store form submissions on a server; it validates inputs client-side and builds an RFC-safe, URL-encoded `mailto:` draft capped at `1800` characters (`MAX_MAILTO_LENGTH`) alongside a clipboard copy option. Because there is no server-side POST endpoint, server-side SQLi/CSRF/automated-form-flooding vectors do not exist in the current architecture. If a backend/form API is added in the future, server-side validation, rate limiting, and CAPTCHA/bot protection (e.g., Turnstile) should be added at that time.
- **CORS Header on Static Hosting:** Live Vercel responses include `Access-Control-Allow-Origin: *` on public static files, which is standard for Vercel public static assets containing no sensitive or user-specific data.
- **Git & Environment Safety:** `.gitignore` ignores `.env*` and `.vercel/`. No credentials or tokens were found in `src/`, `public/`, `index.html`, or `dist/`. (`.vercel/.env.production.local` exists locally from Vercel CLI linkage and is gitignored; its contents were not exposed.)

---

## 3. Security Testing Limitations
- **OWASP ZAP:** Not installed on the Windows host (no Docker/ZAP binary available). Equivalent passive/static checks (CSP validation, security header inspection, XSS/injection sink audit, dependency CVE scan via `pnpm audit`, and simulated CSP enforcement testing) were executed locally.
- **Live Production Intrusive Testing:** No intrusive/stress/fuzz attacks were run against `https://vs-website-gamma.vercel.app/` per non-destructive rules.
