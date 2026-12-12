# 01 — Complete Website Structure Report

**Project:** Varun Systems Corporate Website (`varun-systems-website`)  
**Repository:** `c:\Users\kathu\OneDrive\Desktop\vs website`  
**Live Deployment Inspected:** `https://vs-website-gamma.vercel.app/`  
**Architecture:** Frontend-only Single-Page Application (SPA) built with React `19.3.1`, React Router `8.5.1`, TypeScript `7.0.2`, Vite `8.3.5`, Tailwind CSS `4.3.3`, and `lucide-react` `1.62.0`.

## 1. Routing & Page Inventory (22 Routes)

| Category | Route | Component | Purpose |
|---|---|---|---|
| Main | `/` | `HomePage` | Hero video + Play/Pause toggle, brand logo marquee, company intro, carousels (Expertise, Products, Industries, Why Varun Systems), contact CTA band |
| Main | `/about` | `AboutPage` | Company profile, established in 2014 under Mr. Veerendra, capabilities carousel, sectors carousel, service approach |
| Main | `/services` | `ServicesPage` | Technology expertise directory covering all 15 service areas + enquiry callout |
| Main | `/products` | `ProductsPage` | Searchable, category-filterable catalogue of 27 product categories linking to prefilled enquiries |
| Main | `/industries` | `IndustriesPage` | 4 industry sector groups (Government & Public, Corporate & Private, Manufacturing & Industrial, Infrastructure & Service) |
| Main | `/contact` | `ContactPage` | Confirmed office address (Google/Apple Maps link), email, phone numbers, and client-side `EnquiryForm` |
| Fallback | `*` | `NotFoundPage` | 404 recovery page with `noindex, nofollow` meta tag and links home / to services |
| Expertise Detail (15) | `/services/:slug` | `ServiceDetailPage` | Hero, `"Enquire about this service"` CTA, capability scope carousel, related capabilities carousel |

### All 15 Service Detail Slugs
1. `/services/it-products-and-supply` — IT Products and Supply
2. `/services/computer-maintenance-and-repair` — Computer Maintenance and Repair
3. `/services/network-installation-and-maintenance` — Network Installation and Maintenance
4. `/services/annual-maintenance-contracts` — Annual Maintenance Contracts (AMC)
5. `/services/networking-solutions` — Networking Solutions
6. `/services/cctv-and-surveillance` — CCTV and Surveillance Systems
7. `/services/fire-alarm-and-pa-systems` — Fire Alarm Detection and Public Address
8. `/services/biometric-attendance-and-access-control` — Biometric Attendance and Access Control
9. `/services/cloud-managed-services` — Cloud Managed Services
10. `/services/server-and-storage-solutions` — Server and Storage Solutions
11. `/services/interactive-panels` — Interactive Panels
12. `/services/enterprise-av-and-collaboration` — Enterprise AV and Collaboration Solutions
13. `/services/data-center-and-power-solutions` — Data Center and Power Solutions
14. `/services/manpower-supply` — Manpower Supply
15. `/services/printer-copier-ups-services` — Printer, Copier and UPS Services

## 2. Component & Data Module Inventory
- **Layout & Navigation:** `SiteHeader.tsx`, `SiteFooter.tsx`, `AddressMapLink.tsx`, `Seo.tsx`
- **Interactive & Card Components:** `Carousel.tsx`, `BrandLogoMarquee.tsx`, `EnquiryForm.tsx`, `ServiceCard.tsx`, `ProductCard.tsx`, `IndustryCard.tsx`, `SectionHeading.tsx`
- **Data Modules (`src/data/`):** `company.ts`, `services.ts` (15 entries), `products.ts` (27 entries, 8 categories), `industries.ts` (4 groups), `media.ts`, plus legacy unused modules `brands.ts` and `clients.ts`.
- **Static & Hosting Files:** `index.html`, `vercel.json`, `public/robots.txt`, `public/sitemap.xml`, `public/videos/varun-systems-overview.webm`, `public/images/*`.
