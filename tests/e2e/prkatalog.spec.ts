import { test, expect } from "@playwright/test";

test("only the Romanian and Polish homepages link to the Polish directory profile", async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.setViewportSize({ width: 390, height: 844 });
  const link = page.locator('footer a[href="https://prkatalog.info/pl/strony/m-air-electro-ai"]');
  for (const path of ["/", "/pl"]) {
    await page.goto(path);
    await expect(link).toHaveCount(1);
    await expect(link).toBeVisible();
    await expect(link).toHaveAccessibleName(/PRKatalog/);
    await expect(link).toHaveAttribute("rel", /\bnofollow\b/);
    await expect(link).toHaveAttribute("hreflang", "pl");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  for (const path of ["/en", "/uk", "/marketplace"]) {
    await page.goto(path);
    await expect(page.locator("footer")).toBeVisible();
    await expect(link).toHaveCount(0);
  }
});
