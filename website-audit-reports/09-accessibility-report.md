# 09 — Accessibility Report

**Target Standard:** WCAG 2.2 AA

## Verified Improvements
1. **Motion & Media Controls (`VS-012` — SC 2.2.2, 2.3.3):**
   - Restored accessible **Pause video / Play video** button (`.hero__video-toggle`) on `HomePage.tsx` with `aria-pressed` state and race-condition-safe `userPausedRef` handling.
   - Video automatically pauses and `.brand-marquee__track` animation stops (`animation: none`, duplicate `aria-hidden` set hidden) when `prefers-reduced-motion: reduce` is enabled.
   - Carousels pause on hover (`isHovered`) and keyboard focus (`hasKeyboardFocus`).
2. **Keyboard & Menu Dismissal (`VS-013` — SC 2.1.1, 2.1.2):**
   - Header **Our Expertise** dropdown and mobile navigation drawer close on `Escape` (restoring focus to `<summary>` or `.mobile-menu-toggle`), outside `pointerdown`, and link activation.
3. **Form Validation & Error Identification (`VS-005` — SC 3.3.1, 3.3.3):**
   - Added visible inline error messages (`role="alert"`), `aria-invalid`, `aria-describedby`, and automatic focus on the first invalid field.
4. **Color Contrast (`VS-016` — SC 1.4.3):**
   - Updated `.brand__wordmark strong` from `#d9652c` (`3.59:1`) to `#bc4b14` (**`5.05:1`** on `#ffffff`).
   - Updated input/search placeholders from `#8b848e` (`3.63:1`) to `#6c6570` (**`5.63:1`** on `#ffffff`).
5. **Image Alternative Text (`VS-015` — SC 1.1.1):**
   - Mapped all 82 brand logos in `BrandLogoMarquee.tsx` to clean brand names (fixing `hewlwtt packard` -> `Hewlett Packard`, `pengiun` -> `Penguin Solutions`, `images` -> `Apple`, etc.).
6. **Landmarks & Skip Link:** Verified `<a className="skip-link" href="#main-content">`, `<main id="main-content" tabIndex={-1}>`, and focus management on route changes.
