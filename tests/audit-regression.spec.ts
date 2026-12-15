import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const SERVICE_SLUGS = [
  "it-products-and-supply",
  "computer-maintenance-and-repair",
  "network-installation-and-maintenance",
  "annual-maintenance-contracts",
  "networking-solutions",
  "cctv-and-surveillance",
  "fire-alarm-and-pa-systems",
  "biometric-attendance-and-access-control",
  "cloud-managed-services",
  "server-and-storage-solutions",
  "interactive-panels",
  "enterprise-av-and-collaboration",
  "data-center-and-power-solutions",
  "manpower-supply",
  "printer-copier-ups-services",
];

const ALL_ROUTES = [
  "/",
  "/about",
  "/services",
  "/products",
  "/industries",
  "/contact",
  ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
];

test("all 22 routes render cleanly with single H1, single description meta, and no overflow", async ({
  page,
}) => {
  test.setTimeout(60_000);
  const pageErrors: string[] = [];
  page.on("pageerror", (err) => pageErrors.push(String(err)));

  for (const route of [...ALL_ROUTES, "/about/", "/services/cctv-and-surveillance/", "/nonexistent-route-check"]) {
    await page.goto(route);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toBeVisible();

    const metaDescCount = await page.locator('meta[name="description"]').count();
    expect(metaDescCount, `meta[name="description"] count on ${route}`).toBe(1);

    const robots = await page.evaluate(
      () => document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? null,
    );
    if (route === "/nonexistent-route-check") {
      expect(robots).toBe("noindex, nofollow");
    } else {
      expect(robots).toBeNull();
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow, `horizontal overflow on ${route}`).toBe(false);
  }

  expect(pageErrors).toEqual([]);
});

test("footer expertise column renders all 5 service links plus directory link", async ({ page }) => {
  await page.goto("/");
  const footerLinks = page.locator(".site-footer__column:nth-of-type(3) a");
  await expect(footerLinks).toHaveCount(6);
  const hrefs = await footerLinks.evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  );
  expect(hrefs).toContain("/services");
  expect(hrefs).toContain("/services/computer-maintenance-and-repair");
  expect(hrefs).toContain("/services/network-installation-and-maintenance");
});

test("header dropdown and mobile menu close on Escape and outside click", async ({ page }) => {
  await page.goto("/");
  const summary = page.locator(".services-menu summary");
  await summary.click();
  await expect(page.locator(".services-menu")).toHaveAttribute("open", "");

  await page.locator("h1").click({ force: true });
  await expect(page.locator(".services-menu")).not.toHaveAttribute("open", "");

  await summary.click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".services-menu")).not.toHaveAttribute("open", "");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".mobile-menu-toggle").click();
  await expect(page.locator("#primary-navigation")).toHaveClass(/is-open/);
  await page.keyboard.press("Escape");
  await expect(page.locator("#primary-navigation")).not.toHaveClass(/is-open/);
});

test("products search, category filters, and fire alarm/PA imagery work correctly", async ({
  page,
}) => {
  await page.goto("/products");
  await expect(page.locator("a.product-card")).toHaveCount(27);

  const fireImg = await page
    .locator("a.product-card", { hasText: "Fire Alarm Equipment" })
    .locator("img")
    .getAttribute("src");
  const paImg = await page
    .locator("a.product-card", { hasText: "Public Address Equipment" })
    .locator("img")
    .getAttribute("src");
  expect(fireImg).toBe("/images/fire-alarm-equipment.jpg");
  expect(paImg).toBe("/images/public-address-equipment.jpg");

  await page.getByRole("button", { name: "Security", exact: true }).click();
  await expect(page.locator("a.product-card")).toHaveCount(7);

  await page.fill("#product-search", "Fire Alarm");
  await expect(page.locator("a.product-card")).toHaveCount(1);

  await page.fill("#product-search", "no-matching-equipment");
  await expect(page.getByRole("heading", { name: /No matching product categories/i })).toBeVisible();

  await page.getByRole("button", { name: /Clear filters/i }).click();
  await expect(page.locator("a.product-card")).toHaveCount(27);
});

test("service detail CTA prefills contact form and resets on plain contact navigation", async ({
  page,
}) => {
  await page.goto("/services/cctv-and-surveillance");
  await page.getByRole("link", { name: /Enquire about this service/i }).click();

  await expect(page).toHaveURL(/\/contact\?type=Service%20Enquiry/);
  await expect(page.locator("#enquiry-type")).toHaveValue("Service Enquiry");
  await expect(page.locator("#enquiry-category")).toHaveValue("CCTV and Surveillance Systems");
  await expect(page.locator("#enquiry-subject")).toHaveValue(
    "Service enquiry: CCTV and Surveillance Systems",
  );

  await page.reload();
  await expect(page.locator("#enquiry-category")).toHaveValue("CCTV and Surveillance Systems");

  await page.locator(".site-footer a[href='/contact']").click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator("#enquiry-type")).toHaveValue("General Enquiry");
  await expect(page.locator("#enquiry-category")).toHaveValue("");
  await expect(page.locator("#enquiry-subject")).toHaveValue("");
});

test("clicking individual scope-of-work cards opens prefilled enquiry and prepares demo draft", async ({
  page,
}) => {
  // 1. 2-item grid layout (Interactive Panels)
  await page.goto("/services/interactive-panels");
  await page.getByRole("link", { name: /Educational and classroom applications/i }).click();
  await expect(page).toHaveURL(/\/contact\?type=Service%20Enquiry/);
  await expect(page.locator("#enquiry-type")).toHaveValue("Service Enquiry");
  await expect(page.locator("#enquiry-category")).toHaveValue("Interactive Panels");
  await expect(page.locator("#enquiry-subject")).toHaveValue(
    "Interactive Panels — Educational and classroom applications",
  );

  await page.fill("#enquiry-name", "Vikram Menon");
  await page.fill("#enquiry-company", "Horizon Public School");
  await page.fill("#enquiry-email", "vikram.menon@example.org");
  await page.fill("#enquiry-phone", "+91-98480 11223");
  await page.fill(
    "#enquiry-message",
    "Demo enquiry: Need 8 interactive flat panels with installation for smart classrooms.",
  );
  await page.getByRole("button", { name: /Prepare email/i }).click();
  await expect(page.locator(".form-feedback")).toBeVisible();
  const gridHref = await page.locator(".form-feedback a").first().getAttribute("href");
  expect(gridHref).toContain(
    "mailto:info@varunsystems.in?subject=Interactive%20Panels%20%E2%80%94%20Educational%20and%20classroom%20applications",
  );

  // 2. Carousel layout (Printer, Copier and UPS Services)
  await page.goto("/services/printer-copier-ups-services");
  await page
    .locator('.carousel__slide:not([aria-hidden="true"]) a.scope-slide--link')
    .filter({ hasText: "UPS supply, installation and repair enquiries" })
    .first()
    .click();
  await expect(page).toHaveURL(/\/contact\?type=Service%20Enquiry/);
  await expect(page.locator("#enquiry-type")).toHaveValue("Service Enquiry");
  await expect(page.locator("#enquiry-category")).toHaveValue("Printer, Copier and UPS Services");
  await expect(page.locator("#enquiry-subject")).toHaveValue(
    "Printer, Copier and UPS Services — UPS supply, installation and repair enquiries",
  );

  await page.fill("#enquiry-name", "Meera Nair");
  await page.fill("#enquiry-company", "Deccan Diagnostics Pvt Ltd");
  await page.fill("#enquiry-email", "meera.nair@example.com");
  await page.fill("#enquiry-phone", "+91-90001 44556");
  await page.fill(
    "#enquiry-message",
    "Demo enquiry: Looking for 3-phase online UPS installation and annual maintenance.",
  );
  await page.getByRole("button", { name: /Prepare email/i }).click();
  await expect(page.locator(".form-feedback")).toBeVisible();
  const carouselHref = await page.locator(".form-feedback a").first().getAttribute("href");
  expect(carouselHref).toContain(
    "mailto:info@varunsystems.in?subject=Printer%2C%20Copier%20and%20UPS%20Services%20%E2%80%94%20UPS%20supply%2C%20installation%20and%20repair%20enquiries",
  );
});

test("contact enquiry form validates invalid input and prepares safe mailto drafts", async ({
  page,
}) => {
  await page.goto("/contact");

  await page.getByRole("button", { name: /Prepare email/i }).click();
  await expect(page.locator(".form-field__error")).toHaveCount(4);
  await expect(page.locator(".form-feedback")).toBeHidden();

  await page.fill("#enquiry-name", "   ");
  await page.fill("#enquiry-email", "a@b");
  await page.fill("#enquiry-phone", "not-a-phone-abc");
  await page.fill("#enquiry-subject", "   ");
  await page.fill("#enquiry-message", "   ");
  await page.getByRole("button", { name: /Prepare email/i }).click();
  await expect(page.locator(".form-field__error")).toHaveCount(5);

  await page.fill("#enquiry-name", "Asha Rao");
  await page.fill("#enquiry-email", "asha.rao@example.com");
  await page.fill("#enquiry-phone", "+91-98765 43210");
  await page.fill("#enquiry-subject", "Switches & UPS Quote #1");
  await page.fill("#enquiry-message", "Need 10 managed switches & 2 online UPS units.");
  await page.getByRole("button", { name: /Prepare email/i }).click();

  await expect(page.locator(".form-feedback")).toBeVisible();
  const href = await page.locator(".form-feedback a").first().getAttribute("href");
  expect(href).toContain("mailto:info@varunsystems.in?subject=Switches%20%26%20UPS%20Quote%20%231");

  await page.fill("#enquiry-message", "X".repeat(5000));
  await page.getByRole("button", { name: /Prepare email/i }).click();
  await expect(page.locator(".form-feedback__warning")).toBeVisible();
  const cappedHref = await page.locator(".form-feedback a").first().getAttribute("href");
  expect((cappedHref ?? "").length).toBeLessThanOrEqual(1800);
});

test("contact hero never overlaps H1 across mobile, tablet, and desktop viewports", async ({
  page,
}) => {
  const viewports = [
    { width: 320, height: 700 },
    { width: 360, height: 800 },
    { width: 375, height: 812 },
    { width: 390, height: 844 },
    { width: 430, height: 932 },
    { width: 768, height: 1024 },
    { width: 820, height: 1180 },
    { width: 1440, height: 900 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("/contact");
    await expect(page.locator(".contact-page__hero h1")).toBeVisible();
    const geometry = await page.evaluate(() => {
      const h1 = document.querySelector(".contact-page__hero h1")!.getBoundingClientRect();
      const visual = document.querySelector(".contact-page__visual")!.getBoundingClientRect();
      const overlaps = !(
        h1.right <= visual.left ||
        h1.left >= visual.right ||
        h1.bottom <= visual.top ||
        h1.top >= visual.bottom
      );
      return {
        overlaps,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        visualRight: visual.right,
        innerWidth: window.innerWidth,
      };
    });
    expect(geometry.overlaps, `overlap at ${viewport.width}px`).toBe(false);
    expect(geometry.overflowX, `overflow at ${viewport.width}px`).toBe(false);
    expect(geometry.visualRight).toBeLessThanOrEqual(geometry.innerWidth + 1);
  }
});

test("hero slideshow cycles crisply without pause overlay and brand marquee scrolls without scrollbar", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".hero__video-toggle")).toHaveCount(0);
  await expect(page.locator(".hero__slide")).toHaveCount(6);
  const initialActive = await page.locator(".hero__slide--active").getAttribute("src");
  await page.waitForTimeout(2300);
  const nextActive = await page.locator(".hero__slide--active").getAttribute("src");
  expect(nextActive).not.toBe(initialActive);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const marqueeState = await page.evaluate(() => {
    const viewport = document.querySelector(".brand-marquee__viewport")!;
    const track = document.querySelector(".brand-marquee__track")!;
    return {
      overflowX: getComputedStyle(viewport).overflowX,
      animation: getComputedStyle(track).animation,
      hasScrollbar: viewport.scrollWidth > viewport.clientWidth && getComputedStyle(viewport).overflowX !== "hidden",
    };
  });
  expect(marqueeState.overflowX).toBe("hidden");
  expect(marqueeState.hasScrollbar).toBe(false);
  expect(marqueeState.animation).toContain("90s linear infinite");
});

test("skip link receives initial Tab focus, Google Fonts stylesheet is active, and axe WCAG 2.2 AA passes", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();

  const loadedFonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family))];
  });
  expect(loadedFonts).toEqual(expect.arrayContaining(["Lexend", "Source Sans 3"]));

  for (const route of ["/", "/about", "/services", "/services/interactive-panels", "/products", "/industries", "/contact"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(axe.violations, `axe violations on ${route}`).toEqual([]);
  }
});
