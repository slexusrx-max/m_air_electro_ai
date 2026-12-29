import { pausedDestination } from "@/lib/affiliate/paused-destination";
import { catalog } from "../affiliate/catalog";
import { productFeedIdentity } from "../affiliate/pricing";
import { supplierEntryPaths, type SupplierEntry } from "../marketplace/supplier-discovery";
import { canOrder } from "./state";

// A reviewed model and its exact feed variant are one line. Never merge by
// name or family URL, which can also represent a different pack size.
const models = new Map<string, string | null>();
for (const product of catalog) {
  const identity = productFeedIdentity(product);
  if (identity?.provider === "renogy") {
    models.set(identity.merchantSku, canOrder(product) ? product.id : null);
  }
}

export function feedCartId(entry: SupplierEntry) {
  if (pausedDestination(entry.url) || entry.kind === "parent" || !supplierEntryPaths(entry).length) return null;
  if (models.has(entry.sku)) return models.get(entry.sku) ?? null;
  return "feed-" + entry.sku;
}
