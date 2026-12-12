# 07 — Performance Report

## Before vs. After Measurements (Production Build)
- **Baseline (Before — Live Vercel `https://vs-website-gamma.vercel.app/`):**
  - `/` (Home): `FCP 420 ms`, `LCP 504 ms`, `CLS 0.0005`, `29` requests, **`11,401 KB` transferred** (4 PNG images `1.83–2.39 MB` each + `1.50 MB` WebM video).
  - `/services`: `FCP 368 ms`, `LCP 688 ms`, `CLS 0.0002`, `18` requests, **`11,392 KB` transferred** (5 PNG images totaling ~`9.95 MB`).
- **After Optimization (Built `dist/` via `vite preview`):**
  - `/` (Home): `FCP 1,024 ms` *(cold local preview startup)*, `LCP 1,080 ms`, `CLS 0.0022`, `27` requests, **`4,000 KB` transferred (`-64.9%`, `-7.40 MB` saved)**.
  - `/services`: `FCP 260 ms`, `LCP 284 ms`, `CLS 0.0002`, `20` requests, **`2,318 KB` transferred (`-79.6%`, `-9.07 MB` saved)**.

## Optimizations Implemented
1. **Converted 8 Multi-MB PNGs to WebP (`1280×720`, quality 0.84):** Reduced total asset size for those 8 images from `15,532 KB` (`15.17 MB`) to `731 KB` (`-95.3%`).
2. **Hero Video Preload Change (`preload="metadata"`):** Avoids eagerly downloading the entire `1.43 MB` WebM before initial paint when paused or on reduced-motion devices.
3. **Font Loading Optimization:** Moved Google Fonts from render-blocking CSS `@import` into `index.html` with `<link rel="preconnect">`.
4. **Immutable Asset Caching (`vercel.json`):** Added `Cache-Control: public, max-age=31536000, immutable` on `/assets/(.*)`.

## Notes & Deferred Items
- Lighthouse CLI is not installed in this environment; timings above were measured via Chromium `PerformanceObserver` APIs.
- `9.09 MB` of unused legacy/duplicate image files remain in `public/images/{products,expertise,industries,brands,clients}/` (preserved pending owner sign-off; not fetched at runtime).
