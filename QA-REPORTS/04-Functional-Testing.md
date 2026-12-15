# 04 — Functional Testing Report

**Scope:** Navigation, header/mobile menus, carousels, product search & filters, all 27 product enquiry journeys, all 15 service CTA & scope-card enquiry journeys, contact form validation & `mailto:` draft generation, and contact links (`tel:`, `mailto:`, Google/Apple Maps).

---

## 1. Functional Test Results

| Functional Area | Cases Tested | Passed | Notes / Verification Source |
|---|---|---|---|
| **Logo & Main Navigation** | Header logo, 6 top-level links, `Our Expertise` dropdown (15 services + overview), footer links (Explore + 5 Expertise + View all) | **PASS** | `tests/navigation.spec.ts`, `tests/audit-regression.spec.ts` |
| **Dropdown & Mobile Drawer** | Open/close toggle, `Escape` key closing with focus restoration, outside `pointerdown` closing, mobile nested `Our Expertise` expansion | **PASS** | Tested across all 6 viewports `<= 870px` + `audit-regression.spec.ts` |
| **Carousels (4 on Home, 2 on About, 1 on Industries, 2 on Service Detail)** | Next/Prev buttons, infinite clone wrapping, hover/focus pause, keyboard `ArrowLeft`/`ArrowRight`, focusable `.carousel__track` | **PASS** | `audit-functional.cjs` (`movedForward: true` across all 4 Home carousels) |
| **Product Catalogue Search & Filters** | 27 products rendered, 8 category filter chips (`Security` → 7 cards), keyword search (`Fire Alarm` → 1 card), empty state (`Clear filters` resets to 27) | **PASS** | `tests/audit-regression.spec.ts` |
| **Product Enquiry Journeys (All 27)** | Every product card on `/products` → `/contact?type=Product%20Enquiry&category=...&subject=...` populates `#enquiry-type`, `#enquiry-category`, `#enquiry-subject` | **27 / 27 PASS** | `audit-functional.cjs` |
| **Service CTA Enquiry Journeys (All 15)** | Every service detail `"Enquire about this service"` CTA → `/contact?type=Service%20Enquiry&category=...&subject=...` populates all 3 fields | **15 / 15 PASS** | `audit-functional.cjs` |
| **Scope-of-Work Card Journeys** | Individual capability cards across all 15 services (both `.scope-grid` 2-item layout & `.carousel` layout) prefill service + specific capability subject | **15 / 15 PASS** | `audit-functional.cjs` & `audit-regression.spec.ts` |
| **Plain `/contact` Reset** | Navigating from prefilled `/contact?...` to plain `/contact` resets `#enquiry-type` to `General Enquiry` and clears category/subject | **PASS** | `tests/audit-regression.spec.ts` |
| **Contact Form Validation & Edge Cases** | Empty submit (4 errors), whitespace/invalid email `bad@x`/invalid phone `123`/short message `hi` (5 errors), special chars (`& # ?`), Unicode (Telugu `"హైదరాబాద్"`), double-click submit, 5,000-char truncation warning (`mailto:` capped at `<= 1800` chars), copy-to-clipboard | **PASS** | `tests/unit/site.test.ts` (3 unit suites), `audit-functional.cjs`, `tests/audit-regression.spec.ts` |
| **Contact Links & Maps** | `mailto:info@varunsystems.in`, `tel:+919848952992`, `tel:+919246961768`, Google Maps on desktop (`google.com/maps/place/...`), Apple Maps on iPhone UA (`maps.apple.com/...`) | **PASS** | `tests/navigation.spec.ts` |

---

## 2. Form Delivery Architecture Note
`EnquiryForm.tsx` is a static-site client-side email drafter: upon passing validation, it displays a confirmation panel with a prepared `mailto:` link and a `"Copy enquiry details"` button, explicitly informing the visitor: *"This website does not send or store submissions automatically."* No real customer enquiries or unsolicited emails were sent during testing.
