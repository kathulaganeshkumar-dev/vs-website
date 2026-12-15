# 03 — UI/UX & Visual Design Audit Report

**Scope:** Visual consistency, typography, contrast, copy quality, branding, imagery, and layout behavior across all pages (`Home`, `About`, `Services`, 15 `Service Detail` pages, `Products`, `Industries`, `Contact`, `404`).

---

## 1. Visual & Design Findings

1. **Web Fonts Blocked in Production (`QA-001`):**
   - **Before:** Live screenshots ([live-home.png](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/QA-REPORTS/screenshots/before-fixes/live-home.png)) rendered fallback system `Segoe UI` with `-0.045em` letter-spacing tuned for `Lexend`, visibly cramping headlines.
   - **After:** Self-hosted `@fontsource/lexend` and `@fontsource/source-sans-3` load locally in [desktop-1440x900--home.png](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/QA-REPORTS/screenshots/after-fixes/desktop-1440x900--home.png), restoring intended display typography.
2. **Mobile Hero Text Contrast (`QA-007`):**
   - **Before:** In [mobile-390x844--home.png (before)](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/QA-REPORTS/screenshots/before-fixes/responsive/mobile-390x844--home.png), white headline/lead text sat over bright white/silver areas of the server-rack slide with a light gradient (`0.56 → 0.36 → 0.08`).
   - **After:** Strengthened `.hero__video-bg::after` scrim on desktop (`0.72 → 0.50 → 0.16`) and mobile (`0.64 → 0.72 → 0.58`), visible in [mobile-390x844--home.png (after)](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/QA-REPORTS/screenshots/after-fixes/mobile-390x844--home.png).
3. **Internal Authoring Copy in Customer Pages (`QA-008`):**
   - **Before:** Customer-facing sections contained draft notes such as `"Software licensing enquiries, as listed in the newer company profile."`, `"The newer company profile groups..."`, and `"The address and email above use the latest company profile and confirmed project details."`
   - **After:** Rewrote all 20+ instances in [src/data/services.ts](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/data/services.ts), [src/data/products.ts](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/data/products.ts), and `src/pages/*` into direct, professional enterprise copy without inventing any claims or altering business facts.
4. **Product Image Reuse & Logo Naming (`QA-009`):**
   - **Before:** `Servers`, `Server Racks`, and `Data Center Infrastructure` shared the exact same `/images/server-rack.webp` thumbnail. Also `BrandLogoMarquee.tsx` labeled HPE (`hewlwtt packard.png`) as `"Hewlett Packard"` instead of `"Hewlett Packard Enterprise"`.
   - **After:** Mapped `Server Racks` to `/images/related-server-storage.jpg` and `Data Center Infrastructure` to `/images/data-center-infrastructure-hall.jpg` in [src/data/media.ts](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/data/media.ts); updated `hewlwtt packard` label to `"Hewlett Packard Enterprise"`. All 82 brand logos in `media/vs brands logos/` were verified (Apple `images.png`, HPE `hewlwtt packard.png`, Penguin Solutions `pengiun.png` all load crisply and remain within container bounds).
5. **Consistency Across Internal Pages:**
   - Consistent sticky header (`SiteHeader`), 4-column footer (`SiteFooter`), card elevation/border tokens, button styling, and 2-item grid vs. carousel layout on service detail pages (`Interactive Panels` and `Fire Alarm` 2-item grids vs. multi-item carousels).

---

## 2. Specific Homepage Investigations (Requested Targets)

1. **Empty manufacturer logo `src`:** **Not reproduced / Clean.** All 82 brand logos in `BrandLogoMarquee.tsx` resolve via Vite `import.meta.glob` with non-empty `src` and valid dimensions (`naturalWidth >= 98px`). (Dead code `src/data/brands.ts` is unimported.)
2. **Repeated homepage sections:** **Clean.** Sections follow distinct roles: Hero slideshow → Brand Marquee → Intro → Our Expertise carousel → IT Products carousel → Industries carousel → Why Varun Systems carousel → Contact Band → Footer.
3. **Reused product category images:** **Confirmed & Fixed (`QA-009`).** Resolved the 3-way `server-rack.webp` reuse across `servers`, `server-racks`, and `data-center-infrastructure`.
4. **Service and product enquiry links:** **Verified.** All 27 product cards, 15 service CTAs, and scope-of-work cards carry properly encoded query parameters to `/contact`.
5. **Carousel mobile usability:** **Verified & Improved (`QA-006`).** Carousels work with touch swipe, prev/next buttons, hover/focus pause, and now keyboard `ArrowLeft`/`ArrowRight` + focusable track (`tabIndex={0}`).

---

## 3. Screenshot Evidence Index
- Before fixes: `QA-REPORTS/screenshots/before-fixes/` (`live-home.png`, `live-products.png`, `live-contact.png`, `live-services__cloud-managed-services.png`, plus 32 responsive viewport captures in `before-fixes/responsive/`).
- After fixes: `QA-REPORTS/screenshots/after-fixes/` (`desktop-1440x900--home.png`, `desktop-1440x900--contact.png`, `tablet-768x1024--home.png`, `tablet-768x1024--contact.png`, `mobile-390x844--home.png`, `mobile-390x844--products.png`, `mobile-390x844--contact.png`, `mobile-320x700--contact.png`, `errors--contact-form-validation.png`, `errors--404-not-found.png`).
