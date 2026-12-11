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
