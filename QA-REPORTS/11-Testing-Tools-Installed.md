# 11 — Testing Tools Installed & Configuration Report

All open-source QA, testing, and validation dependencies were installed **project-locally** using the project's existing package manager (`pnpm` v12.29.0) in `devDependencies` (plus `@fontsource/*` runtime font packages in `dependencies` to resolve the CSP font-loading defect). No paid software or global installations were performed.

---

## 1. Installed Packages (`package.json`)

| Package | Version | Category | Reason for Installation | Configuration / Script |
|---|---|---|---|---|
| `@axe-core/playwright` | `^4.14.1` | Accessibility (WCAG 2.2 AA) | Automated WCAG 2.0/2.1/2.2 A & AA scanning across all 22+ routes inside Playwright | Imported in `tests/audit-regression.spec.ts` |
| `lighthouse` | `^13.8.0` | Performance, SEO, BP, A11y | Auditing Core Web Vitals (FCP, LCP, CLS, TBT), SEO, Best Practices, and Accessibility across Home & subpages | Executed via Chrome DevTools Protocol in scratch audit runners |
| `vitest` | `^5.1.2` | Unit & Data Integrity Testing | Fast unit testing for services/products/media integrity, copy hygiene, enquiry validation, and `mailto:` truncation/encoding | `vitest.config.ts` (`tests/unit/**/*.test.ts`), `pnpm test:unit` |
| `html-validate` | `^11.29.0` | HTML5 Standards Validation | Validating `index.html` and built `dist/index.html` markup compliance | `pnpm test:html` (`html-validate index.html`) |
| `autocannon` | `^9.0.0` | Load & Concurrency Testing | Progressive 1–100 virtual connection load testing against local `vite preview` (selected as Node-native replacement since `k6` is not installed on host) | Executed via scratch load-test runner |
| `@types/node` | `^26.6.12` | TypeScript Node Types | Enabling Node `fs`/`path` assertions in `tests/unit/site.test.ts` without type errors | Used by `vitest` / `tsconfig` |
| `@fontsource/lexend` | `^5.3.1` | Runtime Typography (Fix) | Self-hosting `Lexend` (400/500/600/700) to eliminate CSP blocks and external Google Fonts latency | Imported in `src/main.tsx` |
| `@fontsource/source-sans-3` | `^5.3.2` | Runtime Typography (Fix) | Self-hosting `Source Sans 3` (400/500/600/700) to eliminate CSP blocks and external Google Fonts latency | Imported in `src/main.tsx` |

*(Pre-existing test dependency: `@playwright/test` `^1.65.2`, Chromium `chromium-1255` binary already installed; `testMatch: "**/*.spec.ts"` added in `playwright.config.ts` to keep Playwright and Vitest test discovery separated.)*

---

## 2. How to Run the Automated Test Suite

```bash
# 1. Production TypeScript check & Vite bundle
pnpm run build

# 2. Unit & data integrity tests (Vitest)
pnpm run test:unit

# 3. HTML5 markup validation
pnpm run test:html

# 4. End-to-end, responsive, functional, and axe-core WCAG 2.2 AA suite (Playwright)
pnpm run test:e2e

# 5. Run all automated checks (unit + html + e2e) in one command
pnpm test
```

## 3. Continuous Integration (`.github/workflows/ci.yml`)
- Added [.github/workflows/ci.yml](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/.github/workflows/ci.yml) to automatically run `pnpm build`, `pnpm test:unit`, `pnpm test:html`, and `pnpm test:e2e` on pushes/PRs to `main` without exposing secrets or altering Vercel deployment behavior.

## 4. Tool Installation Attempts / Limitations
- **Playwright Firefox & WebKit Binaries:** Attempted `npx.cmd playwright install firefox webkit`; download from `cdn.playwright.dev` stalled at ~20% (`>120s` at low bandwidth) and was cancelled to avoid blocking the audit. Cross-browser testing was completed on **Playwright Chromium**, **Google Chrome**, and **Microsoft Edge**.
- **`k6` & `OWASP ZAP`:** Neither binary nor Docker is installed on the host machine; `autocannon` (`devDependencies`) and static/Playwright security checks were used instead.
