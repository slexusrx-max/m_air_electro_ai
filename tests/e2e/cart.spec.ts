import { test, expect, type Page } from "@playwright/test";

test.use({ viewport: { width: 390, height: 850 }, serviceWorkers: "block" });

test.beforeEach(async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.addInitScript(() => {
    localStorage.setItem("mair-analytics-consent-v3", JSON.stringify({choice:"rejected", at:Date.now()}));
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (text: string) => { document.body.dataset.copied = text; },
    } });
  });
});

async function cart(page: Page, locale: string) {
  await expect(page.locator('[data-cart-ready="true"]')).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", locale);
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}

test("RO and EN keep exact quantities, provider links and market gates without leaving the site", async ({ page }) => {
  await page.goto("/marketplace/products/renogy-n-type-200w");
  const selector = '[data-supplier-product="renogy-panel-200"]';
  const attributes = () => page.locator(selector).first().evaluate(a =>
    ["href","rel","data-tracking-status"].map(key => a.getAttribute(key)));
  const original = await attributes();
  expect(original[0]).toBeTruthy();
  await page.locator('[data-cart-add="renogy-panel-200"]').first().click();
  await page.goto("/renogy/catalog?q=46435567796481");
  await page.locator('[data-cart-add="renogy-panel-200"]').click();
  await page.locator("header [data-cart-link]").first().click();
  await cart(page, "ro");
  await expect(page.locator("[data-cart-line]")).toHaveCount(1);
  await expect(page.locator("[data-cart-total]")).toHaveText("2");
  expect(JSON.stringify(await attributes()) === JSON.stringify(original)).toBe(true);
  await page.locator("[data-cart-line]").getByText("+", { exact: true }).click();
  await page.reload();
  await expect(page.locator("[data-cart-total]")).toHaveText("3");
  await page.goto("/en/cart");
  await cart(page, "en");
  await page.locator("[data-cart-line]").getByText("−", { exact: true }).click();
  await page.locator("[data-cart-copy]").click();
  await expect(page.locator("body")).toHaveAttribute("data-copied", /Renogy EU\n2 × /);
  await page.goto("/en/renogy/catalog?q=46435544924417");
  await page.locator('[data-cart-add="feed-46435544924417"]').click();
  await page.goto("/en/marketplace/products/waterdrop-g3p600");
  await expect(page.locator('[data-market-status="blocked-romania"]').first()).toBeVisible();
  await expect(page.locator('[data-cart-add="waterdrop-g3p600"]')).toHaveCount(0);
  await page.goto("/en/cart");
  await expect(page.locator("[data-cart-total]")).toHaveText("3");
  await page.locator('[data-cart-line="feed-46435544924417"] [data-cart-remove]').click();
  await expect(page.locator("[data-cart-total]")).toHaveText("2");
  await page.locator("[data-cart-clear]").click();
  await expect(page.locator("[data-cart-line]")).toHaveCount(1);
  await page.locator("[data-cart-confirm]").click();
  await expect(page.getByText("Your cart is empty.")).toBeVisible();
});

test("UA sellers stay separate from Poland and the main catalog", async ({ page }) => {
  await page.goto("/uk/marketplace/solar");
  await page.locator('[data-cart-add="SP012"]').click();
  await page.goto("/uk/marketplace/water");
  await page.locator('[data-cart-add="FMV3ECOSTD"]').click();
  await page.locator("header [data-cart-link]").click();
  await cart(page, "uk");
  await expect(page.locator("[data-cart-total]")).toHaveText("2");
  await expect(page.locator("[data-cart-ready] h2")).toHaveCount(2);
  await expect(page.locator('[data-cart-line="SP012"] a')).toHaveAttribute("href", /allpowersukraine\.com\/products\/sp012-solar-panel$/);
  await expect(page.locator('[data-cart-line="FMV3ECOSTD"] a')).toHaveAttribute("href", /^https:\/\/ecosoft\.ua\//);
  await page.goto("/pl");
  await page.locator('[data-cart-add="river-3-plus-pl"]').click();
  await page.locator("header [data-cart-link]").click();
  await cart(page, "pl");
  await expect(page.locator("[data-cart-total]")).toHaveText("1");
  await expect(page.locator("[data-cart-line] a")).toHaveAttribute("href", /^https:\/\/sklep\.ecoflow\.com\.pl\/product-pol-48407-/);
  await expect(page.locator('[data-cart-line] a[rel~="sponsored"]')).toHaveCount(0);
  await page.goto("/cart");
  await cart(page, "ro");
  await expect(page.locator("[data-cart-line]")).toHaveCount(0);
});
