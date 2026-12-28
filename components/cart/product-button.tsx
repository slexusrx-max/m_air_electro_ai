import type { CatalogProduct } from "@/lib/affiliate/types";
import { canOrder } from "@/lib/cart/state";
import { AddToCart } from "./controls";

export function ProductButton({ product, ro }: { product: CatalogProduct; ro: boolean }) {
  return canOrder(product) ? <AddToCart id={product.id} locale={ro ? "ro" : "en"} /> : null;
}
