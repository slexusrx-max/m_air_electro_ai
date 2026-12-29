import { test, expect } from "@playwright/test";

for (const locale of ["ro", "en"]) test(`Renogy 175 W retains its record without a broken checkout link · ${locale}`, async ({ page, baseURL }) => {
  test.setTimeout(180000);
  const origin = new URL(baseURL!).origin;
  const prefix = locale === "en" ? "/en" : "";
  const model = "renogy-flexible-175w";
  const feed = "46435549774081";
  const other = "renogy-panel-200";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.addInitScript(() => {
    localStorage.setItem("mair-analytics-consent-v3", JSON.stringify({ choice: "rejected", at: Date.now() }));
  });
  for (const path of ["/marketplace/solar/panels", "/marketplace/products/" + model,
    "/renogy/catalog?q=" + feed, "/compare?ids=" + other + "," + model, "/search?q=RNG-175DB-H-EU", "/renogy"]) {
    const response = await page.goto(prefix + path, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    const id = path.startsWith("/renogy/catalog") ? "renogy-feed-" + feed : model;
    const note = page.locator(`[data-supplier-product="${id}"]`).first();
    await expect(note).toBeVisible();
    await expect(note).toHaveAttribute("data-tracking-status", "disabled");
    await expect(note).toHaveAttribute("role", "note");
    await expect(page.locator(`a[data-supplier-product="${id}"], a[href*="175-watt-12-volt-flexible"], a[href*="${feed}"][target="_blank"], [data-cart-add="${model}"], [data-cart-add="feed-${feed}"]`)).toHaveCount(0);
    if (path.startsWith("/marketplace/products")) {
      await expect(page.locator("#specifications")).toContainText("RNG-175DB-H-EU");
      await expect(page.locator(`.product-detail a[href="${prefix}/marketplace/solar/panels"]`).first()).toBeVisible();
      await expect(page.locator(`[data-product-photo="${model}"] img`).first()).toBeAttached();
    }
    if (path === "/renogy" || path.startsWith("/compare")) {
      const link = page.locator(`a[data-supplier-product="${other}"]`).first();
      await expect(link).toHaveAttribute("data-tracking-status", new URL(origin).hostname === "mairelectroai.com" ? "active" : "ordinary");
      await expect(page.locator(`[data-cart-add="${other}"]`).first()).toBeEnabled();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  await page.evaluate(([id, valid]) => localStorage.setItem("mair-cart-v1-eu", JSON.stringify([
    { id, quantity: 1 }, { id: valid, quantity: 2 },
  ])), [model, other]);
  await page.goto(prefix + "/cart", { waitUntil: "domcontentloaded" });
  await expect(page.locator("[data-cart-total]")).toHaveText("2");
  await expect(page.locator(`[data-cart-line="${model}"]`)).toHaveCount(0);
  await page.locator("[data-cart-remove-missing]").click();
  await expect(page.locator("[data-cart-remove-missing]")).toHaveCount(0);
  await expect(page.locator(`[data-cart-line="${other}"] output`)).toHaveText("2");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("mair-cart-v1-eu")!))).toEqual([{ id: other, quantity: 2 }]);
});
