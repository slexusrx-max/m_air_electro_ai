import { test, expect } from "@playwright/test";

const launchPath = "/marketplace/products/renogy-shadowflux-200w-2pack";
const badgeUrl = "https://launchpigeon.com/p/m-air-electro-ai?ref=badge";

test("all llms.txt destinations are in the production sitemap", async ({ request }) => {
  const guide = await request.get("/llms.txt");
  expect(guide.status()).toBe(200);
  expect(guide.headers()["content-type"]).toContain("text/plain");
  const urls = [...(await guide.text()).matchAll(/\]\((https:[^)]+)\)/g)].map(match => match[1]);
  expect(new Set(urls).size).toBeGreaterThanOrEqual(14);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const url of urls) expect(sitemap).toContain(`<loc>${url}</loc>`);
});

for (const prefix of ["", "/en"]) {
  test(`visible home answers match FAQ markup in ${prefix || "ro"}`, async ({ page }) => {
    await page.goto(prefix || "/");
    const faq = page.locator('section[aria-labelledby="home-faq"]');
    const data = JSON.parse(await faq.locator('script[type="application/ld+json"]').innerText());
    expect(data["@type"]).toBe("FAQPage");
    expect(data.inLanguage).toBe(prefix ? "en" : "ro");
    expect(data.mainEntity).toHaveLength(4);
    for (const item of data.mainEntity) {
      const row = faq.locator("details").filter({ hasText: item.name });
      await row.locator("summary").click();
      await expect(row.locator("p")).toBeVisible();
      await expect(row.locator("p")).toHaveText(item.acceptedAnswer.text);
    }
    await expect(faq.locator("a")).toHaveAttribute("href", prefix + "/faq");
  });

  test(`LaunchPigeon badge is limited to the registered page in ${prefix || "ro"}`, async ({ page }) => {
    await page.goto(prefix + launchPath);
    const badge = page.locator(`a[href="${badgeUrl}"]`);
    if (!prefix) return expect(badge).toHaveCount(0);
    await expect(badge).toBeVisible();
    await expect(badge).toHaveAttribute("rel", /nofollow/);
    expect((await page.title()).length).toBeLessThanOrEqual(60);
    expect((await page.locator('meta[name="description"]').getAttribute("content"))!.length).toBeLessThanOrEqual(160);
  });
}
