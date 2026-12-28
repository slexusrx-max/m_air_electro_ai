import { expect, test } from "@playwright/test";
import links from "../fixtures/renogy-existing-production-links.json";

const cases = [
  { sku: "RBT12100LFP-M-EU", id: "renogy-mini-100", slug: "renogy-core-mini-100ah", ordinary: "https://eu.renogy.com/products/core-mini-12-8v-100ah-lithium-iron-phosphate-battery?variant=46545423761665", source: "https://eu.renogy.com/products/core-mini-12-8v-100ah-lithium-iron-phosphate-battery?variant=46545423761665" },
  { sku: "RSP200DC-EU", id: "renogy-panel-200", slug: "renogy-n-type-200w", ordinary: "https://eu.renogy.com/products/renogy-16bb-n-type-200-watt-24v-solar-panel", source: "https://eu.renogy.com/products/renogy-16bb-n-type-200-watt-24v-solar-panel?variant=46435567796481" },
] as const;

for (const prefix of ["", "/en"]) test(`exact manufacturer SKU to product and unchanged seller ${prefix || "RO"}`, async ({ page, context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.setViewportSize({ width: 390, height: 844 });
  const production = new URL(baseURL!).hostname === "mairelectroai.com";
  for (const entry of cases) {
    await page.goto(`${prefix}/search?q=${entry.sku.toLowerCase()}`);
    expect(await page.evaluate(() => navigator.webdriver)).toBe(true);
    const card = page.locator(".equipment-card");
    await expect(card).toHaveCount(1);
    await expect(card).toHaveAttribute("data-product-card", entry.id);
    await expect(card).toContainText(entry.sku);
    const expectedHref = production ? links[entry.ordinary] : entry.ordinary;
    const seller = card.locator(`a[data-supplier-product="${entry.id}"]`);
    await expect(seller).toHaveAttribute("href", expectedHref);
    await expect(seller).toHaveAttribute("data-tracking-status", production ? "active" : "ordinary");
    await expect(seller).toBeVisible();
    await card.locator("h3 a").click();
    await expect(page).toHaveURL(`${origin}${prefix}/marketplace/products/${entry.slug}`);
    await expect(page.locator("#specifications")).toContainText(entry.sku);
    await expect(page.locator(`a[data-supplier-product="${entry.id}"]`).first()).toHaveAttribute("href", expectedHref);
    await expect(page.locator(`a[href="${entry.source}"]`).first()).toBeAttached();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
});
