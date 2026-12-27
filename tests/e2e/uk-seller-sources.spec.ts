import { expect, test } from "@playwright/test";

test("Ukrainian filter cards link each replacement kit to the matching system", async ({ page }) => {
  await page.goto("/uk/marketplace/water");
  const card = (model: string) => page.getByRole("article").filter({ has: page.getByRole("heading", { name: `Ecosoft Standard · ${model}` }) });
  const triple = card("FMV3ECOSTD");
  const osmosis = card("MO650MECOSTD");
  await expect(triple.getByRole("link", { name: /CMV3ECO/ })).toHaveAttribute("href", "https://ecosoft.ua/ua/komplekt-kartridzhey-ecosoft-dlya-troynogo-filtra/");
  await expect(osmosis.getByRole("link", { name: "CPV5POSTMIN", exact: true })).toHaveAttribute("href", "https://ecosoft.ua/ua/kartridzhi-dlya-filtra-obratnogo-osmosa-6-months-ecosoft-standard-z-mineralizatorom/");
  await expect(osmosis.getByRole("listitem").filter({ hasText: "CPV5POSTMIN" })).toContainText("без мембрани");
  await expect(osmosis.getByRole("link", { name: "CPV6POSTMIN50GPD", exact: true })).toHaveAttribute("href", "https://ecosoft.ua/ua/6-kartridzhey-ecosoft-dlya-filtra-obratnogo-osmosa-standard-s-mineral/");
  await expect(osmosis.getByRole("listitem").filter({ hasText: "CPV6POSTMIN50GPD" })).toContainText("із мембраною 50 GPD");
});

test("Ukrainian panel guide distinguishes the shipping policy from product availability", async ({ page }) => {
  await page.goto("/uk/marketplace/solar");
  const policy = page.getByRole("link", { name: "політикою доставки ALLPOWERS Ukraine" });
  await expect(policy).toHaveAttribute("href", "https://allpowersukraine.com/pages/політика-доставки");
  await expect(page.getByText(/продавець відправляє замовлення з Польщі або Німеччини/)).toContainText("Nova Post");
});
