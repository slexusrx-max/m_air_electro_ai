import { labels } from "@/lib/cart/labels";
import { polishProduct, ukrainianProducts } from "@/lib/cart/regions";
import { Cart } from "./cart";

export function RegionalCart({ locale }: { locale: "uk" | "pl" }) {
  const products = locale === "uk" ? Object.values(ukrainianProducts) : [polishProduct];
  return <Cart locale={locale} items={products.map(({ id, title, merchant, href }) => ({
    id, title, merchant,
    action: <a href={href} target="_blank" rel="noopener noreferrer">{labels[locale].visit} {merchant} ↗</a>,
  }))} />;
}
