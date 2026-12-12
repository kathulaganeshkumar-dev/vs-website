# 10 — Browser Compatibility Report

## Browsers Tested
| Browser | Environment | Scope Verified | Result |
|---|---|---|---|
| **Google Chrome / Playwright Chromium** | Windows 11 (`@playwright/test` `1.65.2`) | All 22 routes, 16 automated E2E tests, 13 responsive viewports, reduced motion, form validation, video toggle | **Pass (16/16)** |
| **Microsoft Edge (`msedge` channel)** | Windows 11 (`C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`) | Main routes + service detail, `390×844` Contact non-overlap check, Products Data Center filter, EnquiryForm submission, 0 page errors | **Pass (0 errors)** |

## Browsers Not Tested
- **Mozilla Firefox:** Not installed on this Windows host (`C:\Program Files\Mozilla Firefox\firefox.exe` absent).
- **Apple Safari:** Not available on Windows OS. *(Note: `AddressMapLink.tsx` iPhone Safari user-agent routing is covered via Playwright mobile Safari context test in `tests/navigation.spec.ts`.)*
