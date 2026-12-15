# 09 — Accessibility Audit Report (WCAG 2.2 AA)

**Standard:** WCAG 2.2 Level AA  
**Tools:** `@axe-core/playwright` 4.14.1 (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`), Lighthouse Accessibility Audit, and manual/automated keyboard navigation testing.

---

## 1. Automated Scan Summary (Before vs. After)

| Route | `axe-core` Violations (Before) | `axe-core` Violations (After) | Lighthouse Accessibility |
|---|---|---|---|
| `/` (Home) | 32 nodes (`label-content-name-mismatch`: 27, `target-size`: 4, `scrollable-region-focusable`: 1) | **0** | 96 → **100** |
| `/about` | 2 nodes (`target-size`: 2) | **0** | *(Not run)* |
| `/services` | 2 nodes (`target-size`: 2) | **0** | *(Not run)* |
| `/products` | 29 nodes (`label-content-name-mismatch`: 27, `target-size`: 2) | **0** | 96 → **100** |
| `/industries` | 3 nodes (`scrollable-region-focusable`: 1, `target-size`: 2) | **0** | *(Not run)* |
| `/contact` | 2 nodes (`target-size`: 2) | **0** | 96 → **100** |
| All 15 `/services/:slug` pages | 4–9 nodes each (`label-content-name-mismatch` + `target-size`) | **0** | 96 → **100** (`/services/cctv-and-surveillance`) |
| 404 route | 2 nodes (`target-size`: 2) | **0** | *(Not run)* |

**Total across all 24 tested routes post-fix:** **`0` axe-core WCAG 2.2 AA violations**.

---

## 2. Accessibility Issues Found & Fixed

1. **`QA-003` — Initial Keyboard Focus Bypassed Skip Link (`src/App.tsx`):**
   - **Defect:** `RouteEffects` called `document.getElementById("main-content")?.focus()` on initial page load as well as route transitions. Pressing `Tab` on landing jumped straight to `"Discover Varun Systems"` inside `<main>`, skipping `.skip-link` and the entire `<header>` navigation.
   - **Fix:** Updated `RouteEffects` to track `prevPathRef` so `#main-content` is only focused when `location.pathname` actually changes on subsequent client-side navigation (also immune to React 19 `StrictMode` double-effect invocation).
   - **Verified:** Pressing `Tab` on `/` now focuses `.skip-link` (`"Skip to content"`), and pressing `Enter` moves focus to `#main-content`.
2. **`QA-004` — WCAG 2.2 SC 2.5.8 `target-size` Minimum Violations (`src/styles.css`, `SiteFooter.tsx`, `HomePage.tsx`):**
   - **Defect:** Stacked phone and email links in `.site-footer__contact`, `.contact-band__details`, and `.contact-info__item` measured `19px–23px` tall with `< 24px` vertical clickable clearance.
   - **Fix:** Removed `<br />` stacking inside phone groups, wrapped phone links in flex-column containers with `gap: 4px`, and applied `display: inline-flex; min-height: 28px; align-items: center; padding-block: 2px;` so all contact links exceed `24px × 24px`.
3. **`QA-005` — WCAG 2.5.3 `label-content-name-mismatch` (`ProductCard.tsx`, `ServiceDetailPage.tsx`):**
   - **Defect:** `ProductCard` and `scope-slide--link` used `aria-label="Enquire about ..."` that omitted visible card text (`product.description` / `"Enquire"`), causing voice-control mismatch violations across 27 product cards and 60+ scope cards.
   - **Fix:** Removed the overriding `aria-label` so each link's accessible name naturally matches its visible heading/content.
4. **`QA-006` — WCAG 2.1.1 `scrollable-region-focusable` & Carousel Keyboard Arrows (`Carousel.tsx`, `styles.css`):**
   - **Defect:** Carousels without interactive child links (e.g. `Why Varun Systems`, `Industry sectors`) could not be focused/scrolled by keyboard-only users in Safari/WebKit.
   - **Fix:** Added `tabIndex={0}`, `aria-label={`${label} items`}`, `.carousel__track:focus-visible` outline, and `ArrowLeft`/`ArrowRight` key support in [Carousel.tsx](file:///c:/Users/kathu/OneDrive/Desktop/vs%20website/src/components/Carousel.tsx).
5. **`QA-007` — Mobile Hero Text Contrast (`src/styles.css`):**
   - **Defect:** On `390×844` mobile screenshots, the bright server-rack background reduced legibility behind white hero text.
   - **Fix:** Strengthened `.hero__video-bg::after` gradient scrim on desktop (`0.72 → 0.50 → 0.16`) and mobile (`0.64 → 0.72 → 0.58`).

---

## 3. Manual Checks & Accepted Limitations
- **Keyboard Navigation Verified:** Skip link activation, header link tab order, `Our Expertise` `<details>` open/close via `Enter` and `Escape`, mobile menu toggle + `Escape` focus return, carousel prev/next + `ArrowLeft`/`ArrowRight`, product category filter buttons (`aria-pressed`), and contact form validation (`aria-invalid`, `aria-describedby`, `role="alert"`, focus move to first invalid field) all operate cleanly without a mouse.
- **Accepted Exception — Brand Marquee Motion (`prefers-reduced-motion`):** Per the owner's documented decision (`VS-012` in prior audit and asserted in `tests/audit-regression.spec.ts`), `.brand-marquee__track` continues scrolling (`90s linear infinite`) even under `prefers-reduced-motion: reduce`. Because this does not auto-pause or stop under `prefers-reduced-motion` (WCAG 2.2.2 / 2.3.3 consideration), we document it explicitly as an accepted design constraint rather than claiming 100% WCAG compliance across every subjective criterion.
- **Screen Reader Live Testing:** No native screen reader (NVDA/JAWS/VoiceOver) was invoked interactively; semantic landmarks (`header`, `nav`, `main`, `footer`), ARIA attributes (`role="status"`, `aria-live="polite"`, `role="alert"`, `aria-hidden="true"` on cloned slides + `inert`), and heading hierarchy were verified via `axe-core` and DOM inspection.
