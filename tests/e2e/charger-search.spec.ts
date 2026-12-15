import { expect, test } from "@playwright/test";
import { productBySlug } from "../../lib/affiliate/catalog";

test("mobile Romanian charger search preserves the exact reviewed seller variant", async ({ page, context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    return url.origin === origin && route.request().method() === "GET" && !url.pathname.startsWith("/api/")
      ? route.continue()
      : route.abort();
  });
  await page.setViewportSize({ width: 390, height: 900 });
  await context.addCookies([{ name: "mr-electro-locale", value: "ro", url: origin }]);
  const model = productBySlug("renogy-dcc50s-mppt")!;
  await page.goto("/marketplace/chargers?q=" + encodeURIComponent("încărcător 50 A"), { waitUntil: "domcontentloaded" });
  const reject = page.getByRole("button", { name: /Refuz/ });
  if (await reject.isVisible()) await reject.click();
  const supplierEntry = page.locator('[data-feed-sku="46435550920961"]');
  await expect(supplierEntry).toBeVisible();
  await expect(supplierEntry.locator("[data-compare-product]")).toHaveCount(0);
  const card = page.locator(`[data-product-card="${model.id}"]`);
  const seller = `a[data-supplier-product="${model.id}"]`;
  const href = await card.locator(seller).getAttribute("href");
  expect(new URL(href!).searchParams.get("u") ?? href).toBe(model.productUrl);
  await card.locator("[data-compare-product]").click();
  await expect(page.locator(".comparison-tray")).toHaveAttribute("data-count", "1");
  await page.goto("/marketplace/chargers?q=" + encodeURIComponent("încărcător 20 A"), { waitUntil: "domcontentloaded" });
  await expect(page.locator(".comparison-tray")).toHaveAttribute("data-count", "1");
  await page.locator('[data-product-card="dc-dc-charger-20a"] [data-compare-product]').click();
  await expect(page.locator(".comparison-tray")).toHaveAttribute("data-count", "2");
  await page.locator(".comparison-tray-heading a").click();
  const table = page.locator(".comparison-scroll table");
  await expect(table.locator("thead")).toContainText(/50 A/);
  await expect(table.locator("thead")).toContainText(/20 A/);
  await expect(table.locator(seller)).toHaveAttribute("href", href!);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await table.locator(`thead a[href="/marketplace/products/${model.slug}"]`).click();
  await expect(page.locator(seller).first()).toHaveAttribute("href", href!);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});
