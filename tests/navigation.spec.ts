import { expect, test } from "@playwright/test";

test("expertise cards open their service pages", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /IT Products and Supply/ }).first().click();

  await expect(page).toHaveURL(/\/services\/it-products-and-supply$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("descriptive business capability cards open matching expertise pages", async ({ page }) => {
  await page.goto("/about");
  await page.locator(".carousel__slide:not([inert]) a.capability-slide").filter({ hasText: "Product supply" }).click();

  await expect(page).toHaveURL(/\/services\/it-products-and-supply$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("product card content opens a prefilled product enquiry", async ({ page }) => {
  await page.goto("/products");
  const card = page.locator("a.product-card").first();
  const productName = (await card.locator("h3").innerText()).trim();

  await card.locator(".product-card__content").click();

  await expect(page).toHaveURL(/\/contact\?/);
  const params = new URL(page.url()).searchParams;
  expect(params.get("type")).toBe("Product Enquiry");
  expect(params.get("category")).toBe(productName);
  expect(params.get("subject")).toBe(`Product enquiry: ${productName}`);
  await expect(page.locator("#enquiry-category")).toHaveValue(productName);
});

test("industry cards navigate to the matching industry section", async ({ page }) => {
  await page.goto("/");
  const card = page.locator(".carousel__slide:not([inert]) a.industry-card").first();
  const title = (await card.locator("h3").innerText()).trim();
  const anchor = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  await card.locator("h3").click();

  await expect(page).toHaveURL(new RegExp(`/industries#${anchor}$`));
  await expect(page.getByRole("heading", { name: title, exact: true }).first()).toBeVisible();
});

test("ordinary visible text does not use the I-beam cursor", async ({ page }) => {
  await page.goto("/");
  const textCursors = await page.locator("#root *:visible").evaluateAll((elements) =>
    elements
      .filter((element) => element.children.length === 0 && element.textContent?.trim())
      .filter((element) => !element.closest("a, button, input, textarea, select, [contenteditable='true']"))
      .map((element) => getComputedStyle(element).cursor),
  );

  expect(textCursors.length).toBeGreaterThan(0);
  expect(textCursors).not.toContain("text");
});

test("office address opens Google Maps on desktop", async ({ page }) => {
  await page.goto("/contact");
  const address = page.getByRole("link", { name: /F-403, 4th Floor, Dasaiah Plaza/ }).first();

  await expect(address).toHaveAttribute("href", /^https:\/\/www\.google\.com\/maps\/place\//);
  await expect(address).toContainText("F-403, 4th Floor, Dasaiah Plaza, 12-5-37, Patel Nagar, Moosapet, Hyderabad, Telangana 500018, India.");
});

test("office address opens Apple Maps on iPhone", async ({ browser }) => {
  const context = await browser.newContext({
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
    viewport: { width: 390, height: 844 },
    isMobile: true,
  });
  const page = await context.newPage();

  try {
    await page.goto("/contact");
    const address = page.getByRole("link", { name: /F-403, 4th Floor, Dasaiah Plaza/ }).first();
    await expect(address).toHaveAttribute("href", "https://maps.apple.com/?ll=17.4685288,78.4265755&q=Dasaiah%20Plaza");
    await expect(address).toContainText("F-403, 4th Floor, Dasaiah Plaza, 12-5-37, Patel Nagar, Moosapet, Hyderabad, Telangana 500018, India.");
  } finally {
    await context.close();
  }
});

test("brand logos stay contained and the marquee scrolls continuously", async ({ page }) => {
  await page.goto("/");
  const track = page.locator(".brand-marquee__track");
  await expect(track).toBeVisible();

  const dimensions = await track.evaluate((element) => {
    const item = element.querySelector<HTMLElement>(".brand-marquee__item")!;
    const images = [...element.querySelectorAll<HTMLImageElement>(".brand-marquee__item img")];
    const sets = [...element.querySelectorAll<HTMLElement>(".brand-marquee__set")];
    return {
      itemHeight: item.getBoundingClientRect().height,
      maxImageHeight: Math.max(...images.map((image) => image.getBoundingClientRect().height)),
      setWidths: sets.map((set) => set.getBoundingClientRect().width),
      animation: getComputedStyle(element).animation,
      transform: getComputedStyle(element).transform,
    };
  });

  expect(dimensions.maxImageHeight).toBeLessThanOrEqual(dimensions.itemHeight);
  expect(Math.abs(dimensions.setWidths[0] - dimensions.setWidths[1])).toBeLessThan(1);
  expect(dimensions.animation).toContain("90s linear infinite");
  await page.waitForTimeout(400);
  await expect.poll(() => track.evaluate((element) => getComputedStyle(element).transform))
    .not.toBe(dimensions.transform);
});
