# 05 — Responsive Testing Report

## Viewports Tested
- **Desktop:** `1920×1080`, `1600×900`, `1440×900`, `1366×768`
- **Laptop:** `1280×800`, `1024×768`
- **Tablet:** `820×1180`, `768×1024`
- **Mobile:** `430×932`, `390×844`, `375×812`, `360×800`, `320×700`

## Contact Hero Geometry Verification (Before vs. After)
| Viewport | Before (`copy` / `h1` width) | Before Overlap? | After (`h1` width / `visual` width) | After Overlap? | OverflowX |
|---|---|---|---|---|---|
| `320×700` | `0px` (crushed, image clipped at `345px`) | **YES** | `284px` / `284px` (stacked) | **No** | `false` |
| `360×800` | `0px` | **YES** | `324px` / `324px` (stacked) | **No** | `false` |
| `375×812` | `12px` | **YES** | `339px` / `339px` (stacked) | **No** | `false` |
| `390×844` | `27px` | **YES** | `354px` / `354px` (stacked) | **No** | `false` |
| `430×932` | `67px` | **YES** | `394px` / `394px` (stacked) | **No** | `false` |
| `768×1024` | `378px` / `300px` (cramped 2-col) | No | `724px` / `520px` (stacked) | **No** | `false` |
| `820×1180` | Cramped 2-col | No | `768px` / `520px` (stacked) | **No** | `false` |
| `1024×768` | `505px` / `376px` | No | `505px` / `376px` (2-col) | **No** | `false` |
| `1440×900` | `620px` / `486px` | No | `620px` / `486px` (2-col) | **No** | `false` |
| `1920×1080` | `620px` / `486px` | No | `620px` / `486px` (2-col) | **No** | `false` |

## Additional Responsive Checks
- **All 22 Routes Overflow Check:** Automated Playwright test verified `document.documentElement.scrollWidth <= window.innerWidth` across all 22 routes and 8 key responsive widths on `/contact`.
- **Mobile Navigation Drawer (`<=870px`):** Opens cleanly via `.mobile-menu-toggle`, scrolls internally if tall (`max-height: calc(100dvh - 103px)`), closes on navigation, outside click, and `Escape`.
- **Carousels at `<=380px`:** Cleared side margins (`margin-inline: 0`) so cards use full container width when prev/next arrows stack above the track.
