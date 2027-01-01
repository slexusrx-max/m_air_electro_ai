import { expect, test } from "@playwright/test";
import links from "../fixtures/renogy-existing-production-links.json";

const mini200 = "https://eu.renogy.com/products/core-mini-12-8v-200ah-lifepo4-battery-w-low-temperature-protection?variant=46720406716673";
const dcc50 = "https://eu.renogy.com/products/dcc50s-12v-50a-dc-dc-on-board-battery-charger-with-mppt-new-version?variant=46740803715329";
const standard = [
  { sku: "RBT12200LFP-M-EU", id: "renogy-mini-200", slug: "renogy-core-mini-200ah", ordinary: mini200, source: mini200 },
  { sku: "RBC50D1S-EU", id: "renogy-dcc50", slug: "renogy-dcc50s-mppt", ordinary: dcc50, source: dcc50 },
] as const;

const inverter = "https://eu.renogy.com/products/1000w-12v-pure-sine-wave-inverter-with-ups-function";
const dc20 = "https://eu.renogy.com/products/12v-20a-dc-to-dc-battery-charger?variant=46435562684673";
const issuedLinks: Record<string, string> = links;

const cases = [
  ...standard,
  { sku: "R-INVT-PUH1-101235-EU", id: "renogy-inverter-1000", slug: "renogy-pure-sine-1000w", ordinary: inverter, source: inverter },
  { sku: "RBC20D1U-EU", id: "dc-dc-charger-20a", slug: "dc-dc-charger-20a", ordinary: dc20, source: dc20 },

  { sku: "RBT12100LFP-M-EU", id: "renogy-mini-100", slug: "renogy-core-mini-100ah", ordinary: "https://eu.renogy.com/products/core-mini-12-8v-100ah-lithium-iron-phosphate-battery?variant=46545423761665", source: "https://eu.renogy.com/products/core-mini-12-8v-100ah-lithium-iron-phosphate-battery?variant=46545423761665" },
  { sku: "RSP200DC-EU", id: "renogy-panel-200", slug: "renogy-n-type-200w", ordinary: "https://eu.renogy.com/products/renogy-16bb-n-type-200-watt-24v-solar-panel", source: "https://eu.renogy.com/products/renogy-16bb-n-type-200-watt-24v-solar-panel?variant=46435567796481" },
] as const;

for (const prefix of ["", "/en"]) test(`exact manufacturer SKU to product and unchanged seller ${prefix || "RO"}`, async ({ page, context, baseURL }) => {
  test.setTimeout(210000);
  const origin = new URL(baseURL!).origin;
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.setViewportSize({ width: 390, height: 844 });
  const production = new URL(baseURL!).hostname === "mairelectroai.com";
  let added = 0;
  for (const entry of cases) {
    await page.goto(`${prefix}/search?q=${entry.sku.toLowerCase()}`, { waitUntil: "domcontentloaded" });
    expect(await page.evaluate(() => navigator.webdriver)).toBe(true);
    const card = page.locator(".equipment-card");
    await expect(card).toHaveCount(1);
    await expect(card).toHaveAttribute("data-product-card", entry.id);
    await expect(card).toContainText(entry.sku);
    if (entry.id === "renogy-mini-200") {
      await expect(card).toContainText(prefix ? "200 A continuous" : "200 A continuu");
    }
    const expectedHref = production ? issuedLinks[entry.ordinary] ?? entry.ordinary : entry.ordinary;
    const seller = card.locator(`a[data-supplier-product="${entry.id}"]`);
    await expect(seller).toHaveAttribute("href", expectedHref);
    await expect(seller).toHaveAttribute("data-tracking-status", production && issuedLinks[entry.ordinary] ? "active" : "ordinary");
    await expect(seller).toBeVisible();
    await expect(card.locator(`[data-cart-add="${entry.id}"]`)).toBeEnabled();
    await card.locator("h3 a").click();
    await expect(page).toHaveURL(`${origin}${prefix}/marketplace/products/${entry.slug}`);
    await expect(page.locator("#specifications")).toContainText(entry.sku);
    await expect(page.locator(`a[data-supplier-product="${entry.id}"]`).first()).toHaveAttribute("href", expectedHref);
    await expect(page.locator(`a[href="${entry.source}"]`).first()).toBeAttached();
    // The server-rendered SKU can arrive before styles and cart hydration.
    // Verify the mobile layout when the purchase controls are usable.
    const add = page.locator(`.product-detail [data-cart-add="${entry.id}"]`);
    await expect(add).toBeVisible();
    await expect(add).toBeEnabled();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    if (standard.some(model => model.id === entry.id)) {
      await add.click();
      added++;
      await expect(page.locator("header [data-cart-link]").first().locator("b")).toHaveText(String(added));
    }
  }
  await page.goto(prefix + "/cart", { waitUntil: "domcontentloaded" });
  await expect(page.locator("[data-cart-line]")).toHaveCount(standard.length);
  for (const entry of standard) {
    const row = page.locator(`[data-cart-line="${entry.id}"]`);
    await expect(row).toContainText(entry.sku);
    await expect(row.locator("output")).toHaveText("1");
    const link = row.locator(`a[data-supplier-product="${entry.id}"]`);
    await expect(link).toHaveAttribute("href", production ? links[entry.ordinary] : entry.ordinary);
    if (production) await expect(link).toHaveAttribute("rel", /sponsored/);
  }
});
