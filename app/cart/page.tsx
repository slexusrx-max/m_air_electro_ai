import { feedCartId } from "@/lib/cart/renogy";
import { PlatformShell } from "@/components/platform-shell";
import { Cart, type CartItem } from "@/components/cart/cart";
import { SupplierLink } from "@/components/marketplace/supplier-link";
import { RenogyFeedLink } from "@/components/marketplace/renogy-feed-link";
import { catalog } from "@/lib/affiliate/catalog";
import { canOrder } from "@/lib/cart/state";
import { labels } from "@/lib/cart/labels";
import { getRequestLocale } from "@/lib/i18n/request";
import { localizedPath } from "@/lib/i18n/routing";
import { buildMetadata } from "@/lib/metadata";
import { productPhoto } from "@/lib/marketplace/product-photos";
import { searchRenogyFeed, supplierEntryName } from "@/lib/marketplace/supplier-discovery";

export async function generateMetadata() {
  const locale = await getRequestLocale();
  return {
    ...buildMetadata({ path: "/cart", locale, title: labels[locale].title, description: labels[locale].intro }),
    robots: { index: false, follow: false },
  };
}

export default async function Page() {
  const ro = await getRequestLocale() === "ro";
  const locale = ro ? "ro" : "en";
  const t = labels[locale];
  // Only this route needs the complete list. Resolve the same public links as
  // the cards on the server, without sending the visitor's selections upstream.
  const items: CartItem[] = catalog.filter(canOrder).map(p => {
    const { id, provider, brand, kind, productUrl, availability, category, merchant } = p;
    return {
      id, merchant, title: ro ? p.title.ro : p.name,
      sku: p.technicalSpecs.SKU, image: productPhoto(p)?.src,
      details: localizedPath("/marketplace/products/" + p.slug, locale),
      action: <SupplierLink product={{ id, provider, brand, kind, productUrl, availability, category }} ro={ro}>
        {t.visit} {merchant}
      </SupplierLink>,
    };
  });
  for (const entry of searchRenogyFeed("")) {
    const id = feedCartId(entry);
    if (!id || id !== "feed-" + entry.sku) continue;
    items.push({
      id, merchant: "Renogy EU", title: supplierEntryName(entry),
      sku: "Feed SKU " + entry.sku, image: entry.imageUrl ?? undefined,
      details: localizedPath("/renogy/catalog?q=" + entry.sku, locale),
      action: <RenogyFeedLink entry={entry} ro={ro}>{t.visit} Renogy EU</RenogyFeedLink>,
    });
  }
  return <PlatformShell><main className="commerce-page">
    <Cart locale={locale} items={items} />
  </main></PlatformShell>;
}
