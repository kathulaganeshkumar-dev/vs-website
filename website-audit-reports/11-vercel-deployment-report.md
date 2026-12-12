# 11 — Vercel Deployment Report

## Configuration Applied (`vercel.json`)
- **SPA Rewrite:** `{ "source": "/(.*)", "destination": "/index.html" }` ensures direct access and refresh on all React Router routes return HTTP 200.
- **Security & Caching Headers:**
  - `/assets/(.*)` -> `Cache-Control: public, max-age=31536000, immutable`
  - `/(.*)` -> `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Content-Security-Policy`

## Production Deployment & Post-Deploy Live Verification
- **Deployment ID:** `dpl_CWRmM7Y2CcaRF7zjxhQYZD9xzcAA`
- **Deployment URL:** `https://vs-website-6tz9y14e4-ganesh-kumar1.vercel.app`
- **Production Alias:** `https://vs-website-gamma.vercel.app` (`READY`, built in `8.4s`)
- **Live Checks Verified After Deployment:**
  - Security headers (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) confirmed via `curl -sI https://vs-website-gamma.vercel.app/`.
  - `22/22` routes verified (`0` console errors, `0` page errors, `0` HTTP `>=400` responses, `1` `<meta name="description">`, `noindex, nofollow` on 404).
  - Contact hero non-overlap confirmed live at `320×700`, `390×844`, `768×1024`, and `1440×900`.
  - Footer `6/6` expertise links, Products `Security` filter (`7`), Fire Alarm image (`/images/fire-alarm-systems.webp`), Service Detail CTA prefill, EnquiryForm draft, autoplay hero video (without pause overlay), and live `/services` transfer weight (`2,321 KB`, down from `11,392 KB`) confirmed.
- **Domain Advisory (`www.varunsystems.in`):** Currently resolves to an Apache server returning `HTTP/1.1 403 Forbidden`. Until DNS/domain routing is pointed to Vercel, canonical/sitemap/robots references target `https://vs-website-gamma.vercel.app`.
