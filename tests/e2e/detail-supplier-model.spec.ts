import { expect, test } from "@playwright/test";
import { catalog } from "../../lib/affiliate/catalog";
import { productAlternatives } from "../../lib/marketplace/product-alternatives";
import { expectSupplierCta } from "../supplier-link-expectations";

for (const prefix of ["", "/en"]) test(`detail and alternatives identify their own supplier models ${prefix || "RO"}`, async ({ page, context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const production = new URL(baseURL!).hostname === "mairelectroai.com";
  const ro = !prefix;
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.setViewportSize({ width: 390, height: 844 });

  for (const id of ["renogy-mini-100", "renogy-rover-2-20a"]) {
    const main = catalog.find(p => p.id === id)!;
    expect((await page.goto(`${prefix}/marketplace/products/${main.slug}`))?.status()).toBe(200);
    expect(await page.evaluate(() => navigator.webdriver)).toBe(true);
    const models = [main, ...productAlternatives(main, catalog)];
    const labels: string[] = [];
    for (const model of models) {
      const seller = page.locator(`a[data-supplier-product="${model.id}"]`);
      await expectSupplierCta(seller, model, production);
      const title = ro ? model.title.ro : model.name;
      await expect(seller).toContainText(title);
      await expect(seller).toContainText(model.merchant);
      await seller.scrollIntoViewIfNeeded();
      await expect(seller).toBeVisible();
      const box = (await seller.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(391);
      labels.push((await seller.innerText()).trim());
    }
    expect(new Set(labels).size).toBe(models.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  for (const id of ["waterdrop-g3p600", "pecron-e600lfp"]) {
    const model = catalog.find(p => p.id === id)!;
    expect((await page.goto(`${prefix}/marketplace/products/${model.slug}`))?.status()).toBe(200);
    await expect(page.locator(`a[data-supplier-product="${id}"]`)).toHaveCount(0);
    await expect(page.locator(`[data-supplier-product="${id}"][data-tracking-status="disabled"]`)).toBeVisible();
  }
});
