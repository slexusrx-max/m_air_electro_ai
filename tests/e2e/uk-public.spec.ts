import { test, expect } from "@playwright/test";
import { ukrainianPublicRoutes } from "../../lib/i18n/uk-public";
const origin="https://mairelectroai.com";
test("UA pages have actual Ukrainian content, canonical and language switch",async({page, baseURL})=>{
  // Do not open any third-party seller or analytics link.
  const baseOrigin=new URL(baseURL!).origin;
  await page.route("**/*",route=>new URL(route.request().url()).origin===baseOrigin?route.continue():route.abort());
  await page.setViewportSize({width:390,height:900});
  await page.goto("/en");
  await expect(page.getByRole("link",{name:"Українська — головна"})).toHaveAttribute("href","/uk");
  await page.getByRole("link",{name:"Українська — головна"}).click();
  await expect(page.locator("html")).toHaveAttribute("lang","uk");
  await expect(page.locator("h1")).toContainText("Світло вимкнули");
  for(const path of ukrainianPublicRoutes){
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang","uk");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href",origin+path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
    await expect(page.locator("a[data-supplier-product]")).toHaveCount(0);
  }
  await page.getByRole("button",{name:"Розрахувати ємність"}).click();
  await expect(page.locator(".uk-result")).toContainText(/833[,.]3/);
  await page.getByLabel("Середня потужність приладів (Вт)").fill("200");
  await page.getByRole("button",{name:"Розрахувати ємність"}).click();
  await expect(page.locator(".uk-result")).toContainText(/1[\s\u00a0\u202f]666[,.]7/);
  await page.goto("/uk/marketplace/solar");
  await expect(page.getByRole("link",{name:"Перевірити пропозицію у продавця ↗"})).toHaveCount(2);
  await expect(page.getByRole("link",{name:"Перевірити пропозицію у продавця ↗"}).first()).toHaveAttribute("href","https://allpowersukraine.com/products/sp012-solar-panel");
  await page.goto("/uk/marketplace/water");
  await expect(page.getByRole("link",{name:"Перевірити пропозицію у продавця ↗"}).first()).toHaveAttribute("href","https://ecosoft.ua/ua/troynoy-filtr-ecosoft-standard/");
  await page.getByRole("link",{name:"RO",exact:true}).click();
  await expect(page.locator("html")).toHaveAttribute("lang","ro");
  await page.goto("/en/marketplace/solar/panels");
  await expect(page.locator("html")).toHaveAttribute("lang","en");
  await expect(page.locator('link[hreflang="uk"]')).toHaveCount(0);
});

test("leaving Ukrainian pages loads the destination document and its canonical", async ({ page, baseURL }) => {
  const baseOrigin = new URL(baseURL!).origin;
  await page.route("**/*", route => new URL(route.request().url()).origin === baseOrigin ? route.continue() : route.abort());
  await page.setViewportSize({ width: 390, height: 844 });

  for (const [name, path, language] of [["EN", "/en", "en"], ["RO", "/", "ro"]]) {
    await page.goto("/uk");
    await page.getByRole("link", { name, exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await expect(page.locator('link[rel="canonical"]')).toHaveJSProperty("href", new URL(path, origin).href);
    await page.getByRole("link", { name: "Українська — головна" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "uk");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/uk");
  }

  const privacy = page.getByRole("link", { name: "Політика конфіденційності (EN)" });
  const settings = page.getByRole("button", { name: "Налаштування аналітики" });
  // The consent panel initializes after hydration and may already be open.
  await expect(async () => {
    if (!(await privacy.isVisible())) await settings.click({ timeout: 3000 });
    await expect(privacy).toBeVisible({ timeout: 2000 });
  }).toPass({ timeout: 15000 });
  await privacy.click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/en/privacy");
});

test("Polish and Ukrainian switches show the country labels and load the correct document", async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  await page.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ["/", "/en", "/uk"]) {
    await page.goto(path);
    const languages = page.locator(".language-control:visible").first();
    await expect(languages.locator('[hreflang="uk"]')).toHaveText("UA");
    await languages.locator('[hreflang="pl"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "pl");
    await expect(page.locator("h1")).toContainText("w Polsce");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://mairelectroai.com/pl");
    await expect(page.getByRole("button", { name: "Ustawienia analityki" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.getByRole("link", { name: "UA", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  }
});
