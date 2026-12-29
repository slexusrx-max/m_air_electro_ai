import { pausedDestination } from "@/lib/affiliate/paused-destination";
import type { CatalogProduct } from "../affiliate/types";
import type { Locale } from "../i18n/types";

export type Line = { id: string; quantity: number };
export const maxUnits = 99;
export const cartPath = (locale: Locale) => locale === "ro" ? "/cart" : `/${locale}/cart`;
export const storageKey = (locale: Locale) => "mair-cart-v1-" + (locale === "ro" || locale === "en" ? "eu" : locale);

export function canOrder(p: CatalogProduct) {
  return p.kind === "product" && p.availability !== "unavailable" && !!p.productUrl && !pausedDestination(p.productUrl)
    && p.provider !== "waterdrop-eu" && (p.merchantRegion === "RO" || p.merchantRegion === "EU");
}

// Keep only IDs and whole units. Merchant URLs, names and disclosures always
// come from the current trusted catalog, never from browser storage.
export function readLines(value: string | null): Line[] {
  if (!value) return [];
  let rows: unknown;
  try { rows = JSON.parse(value); } catch { return []; }
  if (!Array.isArray(rows)) return [];
  const lines: Line[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    const id = row?.id, quantity = row?.quantity;
    if (typeof id !== "string" || !/^[a-zA-Z0-9_-]{1,120}$/.test(id) || seen.has(id)
      || !Number.isInteger(quantity) || quantity < 1 || quantity > maxUnits) continue;
    seen.add(id);
    lines.push({id, quantity});
  }
  return lines;
}

export function setUnits(lines: Line[], id: string, quantity: number): Line[] {
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > maxUnits) return lines;
  if (!quantity) return lines.filter(line => line.id !== id);
  if (!lines.some(line => line.id === id)) return [...lines, {id, quantity}];
  return lines.map(line => line.id === id ? {id, quantity} : line);
}

export function units(lines: Line[], id?: string) {
  return lines.reduce((n, line) => n + (!id || id === line.id ? line.quantity : 0), 0);
}
