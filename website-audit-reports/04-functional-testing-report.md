# 04 — Functional Testing Report

## 1. Navigation & Routing
- **Header Links:** Home, About Us, Our Expertise (15-item panel + directory link), Products, Industries, Contact all navigate cleanly. Dropdown closes on item click, outside `pointerdown`, and `Escape`.
- **Footer Links:** Fixed `SiteFooter.tsx` slug mismatches (`VS-003`). All 6 links under **Our Expertise** plus all 6 links under **Explore**, phone (`tel:`), email (`mailto:`), and map links (`AddressMapLink`) verify cleanly.
- **Carousels:** Prev/Next controls advance and rewind tracks accurately on Home, About, Service Detail, and Industries without blank slides; autoplay pauses on hover, keyboard focus, and hidden tabs.

## 2. Products Catalogue & Prefill Workflow
- **Search & Category Filtering:** Verified filtering across all 27 products (`Security` -> `7`, `"Fire Alarm"` -> `1`, non-matching query -> empty state + `"Clear filters"` restores `27`).
- **Product Imagery:** Fixed Fire Alarm Equipment & Public Address Equipment to display `/images/fire-alarm-systems.webp`.
- **Prefill URL Round-Trip:** Clicking any product card navigates to `/contact?type=Product%20Enquiry&category=...&subject=...`. Special characters (`&`, `#`, `+`, spaces) encode/decode safely, refresh preserves fields, and navigating to `/contact` without query params now resets fields cleanly (`VS-005`).

## 3. Contact Form (`EnquiryForm.tsx`)
- **Backend Determination:** Confirmed **frontend-only** workflow. Submitting prepares a `mailto:` draft to `info@varunsystems.in` and displays an explicit notice that the website does not send or store submissions automatically.
- **Validation Cases Verified:**
  - Empty submission -> blocked (`4` inline field errors shown, focus moved to first error).
  - Whitespace-only (`"   "`) -> blocked.
  - Invalid email (`"a@b"`) -> blocked.
  - Invalid phone (`"not-a-phone-abc"`) -> blocked; valid `+91-98765 43210` -> accepted; blank optional phone -> accepted.
  - Long message (`5,000` chars) -> `mailto:` URI safely capped at `<= 1800` chars with truncation warning + **"Copy enquiry details"** clipboard button containing the full message.
