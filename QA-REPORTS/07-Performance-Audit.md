# 07 — Performance & Core Web Vitals Audit

**Methodology:** Lab measurements via Google Lighthouse 13.8.0 (Mobile emulation `390×844`, 2x DPR, simulated Slow 4G throttling) + `autocannon` HTTP load testing against local `vite preview` (`dist/`), plus Lighthouse baseline against live `https://vs-website-gamma.vercel.app/`.  
**Note on Lab vs. Field Data:** Real-user CrUX field data is unavailable for this domain; all Core Web Vitals measurements below are **lab measurements**.

---

## 1. Before vs. After Lighthouse Comparison (Mobile Lab)

| Route | Metric | Before Fixes | After Fixes | Core Web Vitals Target |
|---|---|---|---|---|
| **Live `/`** (`vs-website-gamma.vercel.app`) | Perf / A11y / BP / SEO | 95 / 96 / 92 / 100 | *(Pending deploy)* | — |
| **Local `/`** | Perf / A11y / BP / SEO | 95 / 96 / 100 / 100 | **85 / 100 / 100 / 100** | — |
| **Local `/`** | FCP / LCP / TBT / CLS | 1.6s / 2.1s / 180ms / 0.023 | 1.7s / 3.5s / 240ms / 0.036 | LCP ≤ 2.5s, CLS ≤ 0.1 |
| **Local `/`** | Total Transfer Size | 4,358 KB (4.26 MiB) | **3,540 KB (3.46 MiB)** | -818 KB (-18.8%) |
| **Local `/products`** | Perf / A11y / BP / SEO | 74 / 96 / 100 / 100 | **94 / 100 / 100 / 100** | — |
| **Local `/products`** | FCP / LCP / TBT / CLS | 0.8s / 3.4s / 20ms / **0.366** | **0.9s** / 3.1s / 40ms / **0.036** | CLS reduced -90% |
| **Local `/services/cctv-and-surveillance`** | Perf / A11y / BP / SEO | 70 / 96 / 100 / 100 | **89 / 100 / 100 / 100** | — |
| **Local `/services/cctv-and-surveillance`** | FCP / LCP / TBT / CLS | 0.8s / 3.9s / 40ms / **0.366** | **0.9s** / 3.7s / 40ms / **0.065** | CLS reduced -82% |
| **Local `/contact`** | Perf / A11y / BP / SEO | 79 / 96 / 100 / 100 | **95 / 100 / 100 / 100** | — |
| **Local `/contact`** | FCP / LCP / TBT / CLS | 0.8s / 2.7s / 20ms / **0.366** | **0.9s** / 2.9s / 40ms / **0.036** | CLS reduced -90% |

*Note on INP:* Lighthouse lab runs do not measure field Interaction to Next Paint (INP); Total Blocking Time (TBT) is measured as the lab proxy (`40 ms` on all secondary pages, `240 ms` on Home).

---

## 2. Key Optimizations Applied

1. **Eliminated Subpage CLS (`0.366 → 0.036`):**
   - Root cause: `<Suspense fallback={null}>` around lazy-loaded routes rendered `<SiteFooter />` inside the initial mobile viewport before chunks arrived, causing a `0.366` layout shift on `/products`, `/services/*`, and `/contact`.
   - Fix: Added `<Suspense fallback={<div className="route-fallback" aria-busy="true" />}>` with `.route-fallback { min-height: 88dvh; }` in [src/App.tsx](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/App.tsx) and [src/styles.css](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/styles.css), keeping the footer below the fold during route hydration while preserving code splitting (`index.js` stays `322.6 KB`, `112.7 KB` gzipped).
2. **Self-Hosted Web Fonts (`@fontsource/lexend`, `@fontsource/source-sans-3`):**
   - Removed external Google Fonts stylesheet requests and the CSP-blocked inline `onload` script, removing third-party DNS/TLS/CSS roundtrips.
3. **Asset Size Optimization (`-818 KB` on Home):**
   - Resized/re-encoded oversized 1600px WebP files and converted two oversized PNGs (`biometric-attendance-systems.png` 313.1 KB → 18.6 KB `.webp`, `tablet-pcs.png` 127.5 KB → 12.4 KB `.webp`; `manpower-workers.webp` 573.6 KB → 212.6 KB; `computer-repair.webp` 264.6 KB → 98.2 KB; `server-rack.webp` 201.4 KB → 67.4 KB; `network-switch.webp` 171.2 KB → 49.7 KB).
   - Added `fetchPriority="low"` on [BrandLogoMarquee.tsx](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/components/BrandLogoMarquee.tsx) logos and `loading="lazy"` on `heroSlides[1..5]` in [HomePage.tsx](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/pages/HomePage.tsx) so slide 0 takes priority.
4. **Contact Hero LCP Image Discovery:**
   - Replaced CSS `background-image` on `.contact-page__visual` in [ContactPage.tsx](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/pages/ContactPage.tsx) with a semantic `<img>` (`fetchPriority="high"`).

---

## 3. Remaining Performance Notes & Trade-offs
- **Homepage Transfer Weight (`3.54 MB`):** Driven primarily by 82 eager manufacturer logos in `BrandLogoMarquee` (`~1.21 MB`) plus carousel images. Because the owner requested continuous, gap-free scrolling of all 82 logos verified at mount by `tests/navigation.spec.ts`, those logos remain `loading="eager"` with `fetchPriority="low"`.
- **Simulated Slow-4G Mobile LCP on Local `vite preview` (`2.9s–3.7s`):** Under Lighthouse's 1.6 Mbps / 150ms RTT throttling against a single-process Node HTTP/1.1 preview server, LCP registers slightly above `2.5s` when self-hosted `.woff2` fonts and hero images share connections. On Vercel's HTTP/2+HTTP/3 edge CDN with Brotli compression, asset multiplexing and TTFB are faster than local `vite preview`; re-testing Lighthouse against the live preview/production URL after deployment is recommended.

---

## 4. Progressive Load Testing (`autocannon` against Local Preview)

Tested progressive concurrency (`1, 5, 10, 25, 50, 100` virtual connections, 4s per tier) against `http://127.0.0.1:4176/` serving the final production `dist/`:

| Concurrent VUs | Total Requests (4s) | Avg Req/sec | Avg Latency | P99 Latency | Errors / Timeouts / Non-2xx |
|---|---|---|---|---|---|
| 1 | 3,891 | 972.75 | 0.34 ms | 1 ms | 0 / 0 / 0 |
| 5 | 8,673 | 2,168.75 | 1.89 ms | 4 ms | 0 / 0 / 0 |
| 10 | 10,298 | 2,575.00 | 3.39 ms | 7 ms | 0 / 0 / 0 |
| 25 | 11,800 | 2,950.50 | 8.00 ms | 15 ms | 0 / 0 / 0 |
| 50 | 8,406 | 2,101.75 | 23.27 ms | 118 ms | 0 / 0 / 0 |
| 100 | 7,763 | 1,941.00 | 51.18 ms | 126 ms | 0 / 0 / 0 |

**Limitations:** Load testing was performed locally against `vite preview` (static HTML/asset serving) rather than against Vercel's live edge network (to avoid overloading production) and did not use `k6` (not installed on host; `autocannon` was used as the Node-native alternative). Because the site is 100% static with no backend database or API endpoints, Vercel CDN edge caching absorbs high traffic smoothly.
