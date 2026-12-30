import type { Equipment } from "./catalog-data";
import { isCatalogListing } from "./product-presentation";
import { productFeedIdentity } from "@/lib/affiliate/pricing";
export const batterySearchTerms = "battery batteries baterie baterii acumulator acumulatoare";
export const chargerSearchTerms = "charger chargers încărcător încărcătoare încărcare";
export const chargeControllerSearchTerms = "regulator regulatoare de încărcare solară controler controlere";
export const solarPanelSearchTerms = "photovoltaic panels panouri solare fotovoltaice";
export type CatalogQuery = Record<string, string | undefined>;
export const facetLabels: Record<string, [string, string]> = {
  technology: ["Water technology", "Tehnologie apa"],
  installation: ["Water installation", "Instalare apa"],
  voltage: ["Voltage class (V)", "Clasă tensiune (V)"],
  power: ["Power (W)", "Putere (W)"],
  surgePower: ["Surge (W)", "Vârf (W)"],
  capacityAh: ["Capacity (Ah)", "Capacitate (Ah)"],
  capacityWh: ["Stored energy (Wh)", "Energie stocată (Wh)"],
  chemistry: ["Chemistry", "Chimie"],
  bluetooth: ["Bluetooth", "Bluetooth"],
  selfHeating: ["Self-heating", "Autoîncălzire"],
  application: ["Application", "Aplicație"],
  waveform: ["Waveform", "Formă de undă"],
  charger: ["Battery charger", "Încărcător baterie"],
  format: ["Panel format", "Format panou"],
  current: ["Current (A)", "Curent (A)"],
  controllerType: ["Controller type", "Tip regulator"],
};
export function normalizeFacet(key: string, value: string) {
 const normalized = value.trim().toLowerCase().replace(/[\s_]+/g, "-");
 if (key === "format" && ["portable", "rigid", "flexible"].includes(normalized)) return normalized;
 if (key === "waveform" && normalized === "pure-sine") return normalized;
 return value;
}
export function facetValueLabel(key: string, value: string, ro: boolean) {
 const labels: Record<string, [string,string]> = { portable:["Portable","Portabil"],rigid:["Rigid","Rigid"],flexible:["Flexible","Flexibil"],"pure-sine":["Pure sine","Sinus pur"],countertop:["Countertop","Pe blat"],"under-sink":["Under-sink","Sub chiuveta"] };
 return ["format","waveform","installation"].includes(key) ? labels[value]?.[ro ? 1 : 0] ?? value : value;
}
export function normalizeSearch(value: string) {
  return value
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/(\d)[,.](\d)/g, "$1.$2")
    .replace(/[^\p{L}\p{N}.]+/gu, " ")
    .replace(/(\d)\s+(kwh|kw|ah|wh|v|w|a)\b/g, "$1$2")
    .trim();
}

function baseUnits(value: string) {
  return value.replace(/(?<![\w.])(\d+)(?:\.(\d{1,3}))?k(wh|w)\b/g, (_, whole, fraction = "", unit) => {
    const digits = whole + fraction.padEnd(3, "0");
    return digits.replace(/^0+(?=\d)/, "") + unit;
  });
}

// Both inputs are normalized. Ordinary words and model fragments retain substring search.
export function matchesSearchTerm(text: string, term: string) {
  if (!/\d(?:k?wh|k?w|ah|v|a)\b/.test(term)) return text.includes(term);
  const phrase = baseUnits(term);
  const source = baseUnits(text);
  const startsWithRating = /^\d+(?:\.\d+)?(?:ah|wh|v|w|a)\b/.test(phrase);
  const endsWithRating = /(?:^| )\d+(?:\.\d+)?(?:ah|wh|v|w|a)$/.test(phrase);
  // Keep 80 Wh distinct from 1280 Wh, and 200 W distinct from 200 Wh.
  const start = startsWithRating ? "(?<![\\d.])" : "";
  const end = endsWithRating ? "\\b" : "";
  return new RegExp(start + phrase.replaceAll(".", "\\.") + end).test(source);
}

export function cleanQuery(
  query: Record<string, string | string[] | undefined>,
): CatalogQuery {
  return Object.fromEntries(
    Object.entries(query).map(([key, value]) => [
      key,
      (Array.isArray(value) ? value[0] : value)?.slice(0, 150),
    ]),
  );
}
// Manufacturer codes are distinct from the advertiser's numeric feed identities.
// A complete, documented code must not fall through to token matches on a different model.
export function matchesManufacturerSku(product: Equipment, query: string | undefined) {
  const sku = product.technicalSpecs.SKU?.trim().toUpperCase();
  if (product.kind !== "product" || !sku || !query) return false;
  // A branded code is just as specific. Keep all suffixes, including bundle identifiers.
  const term = query.trim().replace(/\s+/g, " ").toUpperCase();
  return term === sku || term === `${product.brand.toUpperCase()} ${sku}`;
}

export function filterEquipment(products: Equipment[], raw: CatalogQuery) {
  const query = cleanQuery(raw);
  const exactSkuSearch = products.some(product => matchesManufacturerSku(product, query.q));
  const search = normalizeSearch(query.q ?? "");
  const compactSearch = search.replaceAll(" ", "");
  const terms = search
    .split(/\s+/)
    .filter(Boolean);
  const results = products.filter((p) => {
    if (!isCatalogListing(p)) return false;
    const modelName = normalizeSearch(p.name);
    const brand = normalizeSearch(p.brand);
    const nameWithoutBrand = brand && modelName.startsWith(`${brand} `)
      ? modelName.slice(brand.length + 1)
      : modelName;
    const exactModelMatch = p.kind === "product" && compactSearch !== "" &&
      [modelName, nameWithoutBrand].some(name => name.replaceAll(" ", "") === compactSearch);
    const names: Record<string, string> = {
      "lithium-batteries": batterySearchTerms,
      inverters: "invertoare invertor",
      "solar-panels": solarPanelSearchTerms,
      chargers: chargerSearchTerms,
      "charge-controllers": chargeControllerSearchTerms,
      "backup-power": "rezerva energie",
      "electrical-accessories": "componente cabluri protectie",
    };
    const haystack = normalizeSearch(
      [
        names[p.category] ?? "",
        p.name,
        p.title.ro,
        p.brand,
        productFeedIdentity(p)?.merchantSku ?? "",
        p.category,
        p.summary.en,
        p.summary.ro,
        p.bestFor.en,
        p.bestFor.ro,
        ...p.tags,
        ...Object.entries(p.facets).map(
          ([k, v]) =>
            `${v}${k === "power" ? "W" : k === "voltage" ? "V" : k === "capacityAh" ? "Ah" : k === "capacityWh" ? "Wh" : ""}`,
        ),
        ...Object.values(p.technicalSpecs),
      ].join(" "),
    );
    return (
      (exactSkuSearch ? matchesManufacturerSku(p, query.q) :
        exactModelMatch || terms.every((term) => matchesSearchTerm(haystack, term))) &&
      Object.keys(facetLabels).every(
        (key) => !query[key] || (p.facets[key] !== undefined && normalizeFacet(key, p.facets[key]) === normalizeFacet(key, query[key]!)),
      ) &&
      (!query.kind || p.kind === query.kind) &&
      (!query.brand || p.brand === query.brand)
    );
  });
  if (query.sort === "name") return results.sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));
  if (query.sort === "models") return results.sort((a, b) => Number(b.kind === "product") - Number(a.kind === "product"));
  return results;
}
export function parseComparison(
  ids: string | undefined,
  products: Equipment[],
) {
  return [...new Set((ids ?? "").split(","))]
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Equipment => Boolean(p))
    .slice(0, 4);
}
export function solarEstimate(
  dailyWh: number,
  sunHours: number,
  yieldFactor: number,
) {
  if (
    ![dailyWh, sunHours, yieldFactor].every(Number.isFinite) ||
    dailyWh <= 0 ||
    sunHours <= 0 ||
    sunHours > 12 ||
    yieldFactor <= 0 ||
    yieldFactor > 1
  )
    return null;
  const watts = Math.ceil(dailyWh / sunHours / yieldFactor);
  return Number.isSafeInteger(watts) && watts > 0 ? watts : null;
}
