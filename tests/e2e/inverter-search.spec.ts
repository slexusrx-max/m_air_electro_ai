import { expect, test } from "@playwright/test";
import reviewed from "../../data/renogy-reviewed-products.json";

for (const locale of ["ro", "en"] as const) {
  test(`mobile inverter search separates peak and continuous power through comparison ${locale}`, async ({ page, context, baseURL }) => {
    const prefix = locale === "en" ? "/en" : "";
    await context.addCookies([{ name: "mr-electro-locale", value: locale, url: baseURL! }]);
    await page.setViewportSize({ width: 390, height: 900 });
    for (const [query, watts] of [[4, 2000], [6, 3000]] as const) {
      await page.goto(`${prefix}/marketplace/inverters?q=${query}%20kW`);
      const reject = page.getByRole("button", { name: /Refuz|Reject/ });
      if (await reject.isVisible()) await reject.click();
      const card = page.locator(`[data-product-card="renogy-pure-sine-${watts}w"]`);
      await expect(card.locator("dt").first()).toHaveText(locale === "ro" ? "Putere continuă" : "Continuous output");
      await expect(card.locator("dt").nth(1)).toHaveText(locale === "ro" ? "Putere de vârf" : "Peak output");
      await expect(card.locator("dd")).toHaveText([`${watts} W`, `${query * 1000} W`, "12 V"]);
      await card.locator("[data-compare-product]").click();
      await expect(page.locator(".comparison-tray")).toHaveAttribute("data-count", query === 4 ? "1" : "2");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    await page.locator(".comparison-tray-heading a").click();
    const table = page.locator(".comparison-scroll table");
    await expect(table.getByRole("row").filter({ hasText: /Continuous AC output|Putere AC continuă/ })).toContainText(/2000 W.*3000 W/);
    await expect(table.getByRole("row").filter({ hasText: /Peak \/ surge output|Putere de vârf/ })).toContainText(/4000 W.*6000 W/);
    const model = reviewed.find(item => item.id === "renogy-pure-sine-2000w")!;
    const supplier = `a[data-supplier-product="${model.id}"]`;
    const href = await table.locator(supplier).getAttribute("href");
    await table.locator(`thead a[href="${prefix}/marketplace/products/${model.id}"]`).click();
    await expect(page.locator(supplier).first()).toHaveAttribute("href", href!);
    expect(new URL(href!).searchParams.get("u") ?? href).toBe(model.url);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}
