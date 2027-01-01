import { test, expect } from "@playwright/test";
import { localizedPath } from "../../lib/i18n/routing";

const stations = [
  { id: "pecron-e1000lfp", model: "E1000LFP", wh: 1024, watts: 1800, slug: "pecron-e1000lfp-portable-power-station" },
  { id: "pecron-e300lfp", model: "E300LFP", wh: 288, watts: 600, slug: "pecron-e300lfp-solar-power-and-generator" },
  { id: "pecron-e600lfp", model: "E600LFP", wh: 614, watts: 1200, slug: "pecron-e600lfp" },
];
const other = "pecron-e1500lfp";

for (const locale of ["ro", "en"] as const) {
  test(`PECRON EU unverified destinations stay comparison-only · ${locale}`, async ({ page, context, baseURL }, info) => {
    test.setTimeout(180000);
    const origin = new URL(baseURL!).origin;
    await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
    await context.addCookies([{ name: "mr-electro-locale", value: locale, url: origin }]);
    await page.setViewportSize({ width: 390, height: 844 });
    const visit = async (path: string) => {
      const response = await page.goto(localizedPath(path, locale), { waitUntil: "domcontentloaded" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      for (const { id, slug } of stations) {
        await expect(page.locator(`a[href="https://eu.pecron.com/products/${slug}"], a[data-supplier-product="${id}"], [data-cart-add="${id}"]`)).toHaveCount(0);
      }
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    };
    const note = async (station: typeof stations[number]) => {
      const el = page.locator(`[data-supplier-product="${station.id}"]`).first();
      await expect(el).toBeVisible();
      await expect(el).toHaveAttribute("data-supplier", "pecron-eu");
      await expect(el).toHaveAttribute("data-market-status", "destination-paused");
      await expect(el).toHaveAttribute("data-tracking-status", "disabled");
      await expect(el).toContainText("PECRON EU");
      await expect(el).toContainText(station.model);
      await expect(el).toContainText(station.model === "E600LFP"
        ? (locale === "ro" ? "nu este confirmată" : "is not confirmed")
        : (locale === "ro" ? "nu mai deschide" : "no longer opens"));
    };

    await visit("/photo-credits");
    for (const { model } of stations) await expect(page.locator("main")).toContainText("PECRON " + model);
    await expect(page.locator('a[href*="175-watt-12-volt-flexible"]')).toHaveCount(0);
    await expect(page.locator('a[href="https://eu.pecron.com/products/e1500lfp-power-station-2200w-1536wh"]')).toHaveCount(1);
    await visit("/");
    for (const station of stations.filter(s => s.model !== "E600LFP")) await note(station);
    for (const station of stations) {
      await visit("/search?q=" + station.model);
      await note(station);
      await visit("/marketplace/products/" + station.id);
      await note(station);
      await expect(page.locator("#specifications")).toContainText(station.wh + " Wh");
      await expect(page.locator("#specifications")).toContainText(station.watts + " W");
      await expect(page.locator(".product-detail img").first()).toBeAttached();
      await expect(page.locator(".product-detail [data-compare-product]")).toBeVisible();
      await expect(page.locator('.product-detail a[href="#alternatives"]')).toBeVisible();
      await expect(page.locator("#alternatives")).toBeVisible();
      await expect(page.locator(".product-grid [data-market-status=destination-paused]")).toHaveCount(0);
      await expect(page.locator(".product-grid [data-cart-add]").first()).toBeEnabled();
      await page.locator(".product-detail article").screenshot({ path: info.outputPath(station.id + ".png") });
    }

    await visit("/marketplace/find-my-solution");
    await expect(page.getByTestId("finder-controls")).toBeEnabled();
    await page.locator('[data-scenario="essentials"]').click();
    await page.getByTestId("finder-controls").locator("button.button-primary").click();
    await page.getByTestId("finder-controls").locator("button.button-primary").click();
    const results = page.locator(".finder-results");
    await expect(results).toContainText("500 Wh");
    await expect(results.locator(".equipment-card")).toHaveCount(4);
    await expect(results.locator("[data-market-status=destination-paused]")).toHaveCount(0);

    await visit("/compare?ids=" + [...stations.map(s => s.id), other].join(","));
    for (const station of stations) await note(station);
    await expect(page.locator(`table a[data-supplier-product="${other}"]`)).toHaveAttribute("data-tracking-status", "ordinary");
    await expect(page.locator(`table [data-cart-add="${other}"]`)).toBeEnabled();

    await page.evaluate(rows => localStorage.setItem("mair-cart-v1-eu", JSON.stringify(rows)),
      [...stations.map(({ id }) => ({ id, quantity: 1 })), { id: other, quantity: 2 }]);
    await visit("/cart");
    await expect(page.locator("[data-cart-total]")).toHaveText("2");
    await expect(page.locator("[data-cart-line]")).toHaveCount(1);
    await page.locator("[data-cart-remove-missing]").click();
    await expect(page.locator(`[data-cart-line="${other}"] output`)).toHaveText("2");
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem("mair-cart-v1-eu")!))).toEqual([{ id: other, quantity: 2 }]);
  });
}
