import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { company } from "../../src/data/company";
import { industries } from "../../src/data/industries";
import { industryImage, productImage, serviceCapabilityImage, serviceImage } from "../../src/data/media";
import { productCategories, products } from "../../src/data/products";
import { getService, services } from "../../src/data/services";
import { buildMailtoHref, categories, enquiryTypes, MAX_MAILTO_LENGTH, validateEnquiry } from "../../src/lib/enquiry";

const publicDir = path.resolve(process.cwd(), "public");

function assetExists(urlPath: string) {
  const rel = urlPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(publicDir, rel));
}

describe("Data integrity and media assets", () => {
  it("exposes 15 services with unique slugs and existing media", () => {
    expect(services).toHaveLength(15);
    const slugs = new Set(services.map((s) => s.slug));
    expect(slugs.size).toBe(15);

    for (const service of services) {
      expect(getService(service.slug)).toBe(service);
      expect(service.capabilities.length).toBeGreaterThan(0);
      expect(assetExists(serviceImage(service))).toBe(true);
      for (const cap of service.capabilities) {
        expect(assetExists(serviceCapabilityImage(service, cap))).toBe(true);
      }
      expect(service.introduction).not.toMatch(/newer company profile|confirmed project details/i);
    }
  });

  it("exposes 27 products with unique slugs, valid categories, and existing media", () => {
    expect(products).toHaveLength(27);
    const slugs = new Set(products.map((p) => p.slug));
    expect(slugs.size).toBe(27);

    for (const product of products) {
      expect(productCategories).toContain(product.category);
      expect(assetExists(productImage(product))).toBe(true);
      expect(product.description).not.toMatch(/newer company profile|confirmed project details/i);
    }

    expect(productImage(products.find((p) => p.slug === "server-racks")!)).not.toBe(
      productImage(products.find((p) => p.slug === "servers")!),
    );
    expect(productImage(products.find((p) => p.slug === "data-center-infrastructure")!)).not.toBe(
      productImage(products.find((p) => p.slug === "servers")!),
    );
  });

  it("exposes 4 industry groups with existing media and valid company contact details", () => {
    expect(industries).toHaveLength(4);
    for (const group of industries) {
      expect(group.sectors.length).toBeGreaterThan(0);
      expect(assetExists(industryImage(group))).toBe(true);
    }
    expect(company.email).toBe("info@varunsystems.in");
    expect(company.phones).toHaveLength(2);
    expect(categories).toHaveLength(41);
  });
});

describe("Enquiry validation and mailto builder", () => {
  it("rejects empty, whitespace, invalid emails, and invalid phone numbers", () => {
    const errors = validateEnquiry({
      name: " ",
      email: "bad@x",
      phone: "abc",
      enquiryType: "Invalid Type",
      subject: " ",
      message: "hi",
    });
    expect(Object.keys(errors)).toEqual([
      "name",
      "email",
      "phone",
      "enquiryType",
      "subject",
      "message",
    ]);
  });

  it("accepts valid enquiries including Unicode and blank optional phone", () => {
    const errors = validateEnquiry({
      name: "Srinivas Rao",
      email: "srinivas@example.org",
      phone: "",
      enquiryType: enquiryTypes[1],
      subject: "Networking Quote — Hyderabad",
      message: "హైదరాబాద్ campus LAN upgrade for 4 floors.",
    });
    expect(errors).toEqual({});
  });

  it("caps long mailto URIs to MAX_MAILTO_LENGTH and flags truncation", () => {
    const short = buildMailtoHref("Quote", "Short message");
    expect(short.truncated).toBe(false);
    expect(short.href).toContain("mailto:info@varunsystems.in?subject=Quote");

    const long = buildMailtoHref("Long Quote", "A".repeat(4000));
    expect(long.truncated).toBe(true);
    expect(long.href.length).toBeLessThanOrEqual(MAX_MAILTO_LENGTH);
  });
});
