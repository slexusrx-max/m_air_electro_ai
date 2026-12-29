import { pausedDestination } from "@/lib/affiliate/paused-destination";
import { feedCartId } from "@/lib/cart/renogy";
import { AddToCart } from "@/components/cart/controls";
import { RenogyFeedLink } from "./renogy-feed-link";
import Image from "next/image";
import Link from "@/components/localized-link";
import type { PublicSupplierPrice } from "@/lib/affiliate/pricing";
import { supplierEntryName, type SupplierEntry } from "@/lib/marketplace/supplier-discovery";

export function SupplierEntryCard({ entry, ro }: { entry: SupplierEntry; price?: PublicSupplierPrice; ro: boolean }) {
  const id = feedCartId(entry);
  return <article className="supplier-entry-card" data-feed-sku={entry.sku} data-price-status="unavailable">
    {entry.imageUrl && <div className="equipment-visual product-model-photo" data-feed-photo={entry.sku}>
      <Image src={entry.imageUrl} alt={supplierEntryName(entry)} width={600} height={420}
        unoptimized sizes="(max-width: 768px) 85vw, 360px" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
    </div>}
    <p className="eyebrow">Renogy EU · {ro ? "Catalog furnizor" : "Supplier catalog"}</p>
    <h3>{supplierEntryName(entry)}</h3>
    <p className="small-copy">SKU {entry.sku} · {entry.kind === "variant" ? (ro ? "Variantă" : "Variant") : entry.kind === "parent" ? (ro ? "Poziție principală" : "Parent entry") : (ro ? "Poziție feed" : "Feed entry")}</p>
    <p>{ro ? "Denumire din feed-ul oficial. Specificațiile și compatibilitatea acestei poziții nu sunt evaluate individual." : "Name from the official feed. Specifications and compatibility of this entry have not been individually evaluated."}</p>
    {id && <AddToCart id={id} locale={ro ? "ro" : "en"} />}
    <RenogyFeedLink className="button-primary" entry={entry} ro={ro}>{ro ? "Verifică prețul actual la furnizor" : "Check current price with supplier"}</RenogyFeedLink>
    {!pausedDestination(entry.url) && <p className="small-copy">{ro ? "Selectează varianta exactă pe pagina furnizorului. Linkurile afiliate sunt marcate." : "Select the exact variant on the supplier page. Affiliate links are labelled."}</p>}
    <Link href={`/renogy/catalog?q=${entry.sku}`}>{ro ? "Vezi în indexul furnizorului" : "View in the supplier index"} →</Link>
  </article>;
}
