# 06 — Security Audit Report

## 1. Architecture & Attack Surface
- **Static Frontend SPA:** No server-side routes, no database connections, no authentication/session cookies, no file uploads, and no API keys or secrets in `src/` or `dist/`.
- **Form Handling:** `EnquiryForm` processes user input locally in browser memory, encodes values via `encodeURIComponent` into a `mailto:` URI, and does not persist PII in `localStorage`/`sessionStorage` or send data over the network.

## 2. Dependency Vulnerability Audit (`pnpm audit`)
- **Before:** `2` High advisories in `react-router@8.5.0` (`GHSA-2rq8-3rm6-2w8f`, `GHSA-qhgm-jj2j-75wj`).
- **Fix Applied:** Upgraded `react-router` to `8.5.1` (`package.json` + `pnpm-lock.yaml`).
- **After:** `pnpm audit --json` reports **`0` critical, `0` high, `0` moderate, `0` low**.

## 3. HTTP Security Headers (`vercel.json`)
- **Before (Live Vercel):** Only `Strict-Transport-Security` was returned. `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy` were missing.
- **Fix Applied in `vercel.json`:**
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy` restricting scripts to `'self'`, media/connect to `'self'`, `frame-ancestors 'none'`, `base-uri 'self'`, and `form-action 'self' mailto:`.
  - *(Note: Live Vercel headers will take effect after deployment approval.)*

## 4. XSS, Injection & Open Redirect Checks
- React JSX escapes all dynamic content; zero `dangerouslySetInnerHTML`, `eval`, or `innerHTML` sinks exist in `src/`.
- URL query parameters (`?type=`, `?category=`) are allowlist-checked against `enquiryTypes` and `categories`; unknown values fall back safely (`General Enquiry` / `""`).
- Removed external anchor pointing to `https://www.varunsystems.in` (`HTTP 403 Forbidden`).
