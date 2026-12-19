import test from "node:test";
import assert from "node:assert/strict";
import feed from "../data/renogy-feed-variants.json";
import { catalog } from "../lib/affiliate/catalog";
import { productFeedIdentity, pricesBySkuFromSnapshots, type SupplierPriceSnapshot } from "../lib/affiliate/pricing";
import { discoverEquipment, searchRenogyFeed, supplierEntryPaths } from "../lib/marketplace/supplier-discovery";
import { comparableSelection } from "../lib/marketplace/comparison";
import { stationRecommendations } from "../lib/marketplace/selection-guidance";
import { estimateSystem } from "../lib/marketplace/recommendation";

test("every official Renogy SKU is discoverable exactly once in general search", () => {
  assert.equal(feed.products.length, 365);
  for (const entry of feed.products) {
    const result = discoverEquipment(catalog, { q: entry.sku });
    assert.equal(result.length, 1, entry.sku);
    assert.equal(result[0].type === "reviewed" ? productFeedIdentity(result[0].product)?.merchantSku : result[0].entry.sku, entry.sku);
  }
});
test("reviewed exact variants are deduplicated without collapsing other variants", () => {
  const result = discoverEquipment(catalog, { q: "core mini" });
  const skus = result.map(item => item.type === "reviewed" ? productFeedIdentity(item.product)?.merchantSku : item.entry.sku).filter(Boolean);
  assert.equal(new Set(skus).size, skus.length);
  assert.ok(result.some(item => item.type === "reviewed"));
  assert.ok(result.some(item => item.type === "supplier"));
});
test("technical filters never infer feed specifications; source and region remain exact", () => {
  assert.ok(discoverEquipment(catalog, { capacityAh: "100" }).every(item => item.type === "reviewed"));
  assert.ok(discoverEquipment(catalog, { brand: "Waterdrop" }).every(item => item.type === "reviewed" && item.product.category === "water"));
  assert.ok(discoverEquipment(catalog, { kind: "equipment-class" }).every(item => item.type === "reviewed" && item.product.kind === "equipment-class"));
  for (const item of discoverEquipment(catalog, { kind: "supplier-entry" })) {
    assert.equal(item.type, "supplier");
    if (item.type === "supplier") assert.equal(new URL(item.entry.url).origin, "https://eu.renogy.com");
  }
});
test("feed classification distinguishes accessories and services from equipment", () => {
  for (const entry of feed.products.filter(p => /worry-free|shippingcharge|price-difference/.test(p.url))) assert.deepEqual(supplierEntryPaths(entry), []);
  const bluetoothEntry = feed.products.find(p => p.name.endsWith(" - Bluetooth Module"))!;
  assert.deepEqual(supplierEntryPaths(bluetoothEntry), ["electrical-components"]);
  const panels = discoverEquipment(catalog, { kind: "supplier-entry" }, "/marketplace/solar/panels");
  assert.ok(panels.length > 0);
  assert.ok(panels.every(item => item.type === "supplier" && supplierEntryPaths(item.entry).includes("solar/panels")));
});
test("comparison rejects mixed roles and guides, keeps 2-4 exact models", () => {
  assert.equal(comparableSelection("renogy-mini-100,renogy-panel-200", catalog).invalid, true);
  assert.equal(comparableSelection("battery-lfp-100,renogy-mini-100", catalog).invalid, true);
  assert.equal(comparableSelection("renogy-mini-100,renogy-mini-200", catalog).selected.length, 2);
});
test("finder best match is smallest adequate capacity, reserve is factual, unknowns rejected", () => {
  const requirement = estimateSystem(200, 300, 4)!;
  const results = stationRecommendations(catalog, "EU", requirement);
  assert.equal(results[0].role, "best");
  assert.ok(results.some(item => item.role === "reserve"));
  for (const item of results) {
    assert.ok(item.reserveWh >= 0 && item.powerReserveW >= 0);
    assert.equal(item.reserveWh, Math.round(Number(item.product.facets.capacityWh) - requirement.batteryWh));
    assert.ok(Number(item.product.facets.power) >= requirement.surgeW);
  }
  assert.deepEqual(stationRecommendations(catalog, "US", requirement), []);
  assert.deepEqual(stationRecommendations(catalog.map(p => ({ ...p, facets: {} })), "EU", requirement), []);
});
test("price snapshots reject malformed and duplicate rows, newest invalid values do not resurrect old prices", () => {
  const now = Date.parse("2026-10-26T12:00:00Z");
  const snapshot: SupplierPriceSnapshot = { provider: "renogy", catalogId: "28907", retrievedAt: "2026-10-26T11:00:00Z", records: [{ merchantSku: "123", amount: 50, currency: "EUR" }] };
  const newer = { ...snapshot, retrievedAt: "2026-10-26T12:00:00Z", records: [{ merchantSku: "123", amount: NaN, currency: "EUR" }] };
  assert.deepEqual(pricesBySkuFromSnapshots([snapshot, newer], "renogy", now), {});
  assert.deepEqual(pricesBySkuFromSnapshots([snapshot, snapshot], "renogy", now), {});
  assert.deepEqual(pricesBySkuFromSnapshots([null, { ...snapshot, records: [null] }] as unknown as SupplierPriceSnapshot[], "renogy", now), {});
  assert.deepEqual(pricesBySkuFromSnapshots([snapshot], "waterdrop-eu", now), {});
  for (const amount of [1.234, 0, -1, Infinity, Number.MAX_VALUE]) {
    assert.deepEqual(pricesBySkuFromSnapshots([{ ...snapshot, records: [{ merchantSku: "123", amount, currency: "EUR" }] }], "renogy", now), {});
  }
});

test("unit searches match whole ratings across reviewed models and supplier titles", () => {
  const reviewed = (q: string) => discoverEquipment(catalog, { q }).flatMap(item =>
    item.type === "reviewed" ? [item.product.id] : []);
  assert.deepEqual(reviewed("2 kW"), reviewed("2000 W"));
  assert.ok(reviewed("2 kW").includes("renogy-pure-sine-2000w"));
  assert.ok(!reviewed("2 kWh").includes("renogy-pure-sine-2000w"));
  assert.ok(reviewed("1,28 kWh").includes("renogy-mini-100"));
  assert.ok(!reviewed("80 Wh").includes("renogy-mini-100"));
  assert.ok(!reviewed("2.8 V").includes("renogy-pro-smart-200ah"));
  assert.ok(!reviewed("8 V").includes("pecron-ep3800-48v"));
  assert.ok(reviewed("12,8 V").includes("renogy-pro-smart-200ah"));
  assert.deepEqual(searchRenogyFeed("2 kW"), searchRenogyFeed("2000 W"));
  assert.ok(searchRenogyFeed("200 W").length > 0);
  assert.ok(!searchRenogyFeed("200 W").some(entry => /1200W/i.test(entry.name) && !/\b200W/i.test(entry.name)));
});

test("Romanian singular and plural battery queries find the same classified 100 Ah entries", () => {
  const path = "/marketplace/batteries";
  const find = (noun: string) => discoverEquipment(catalog, { q: noun + " 100 Ah", kind: "supplier-entry" }, path);
  const plural = find("baterii");
  assert.ok(plural.length > 0);
  for (const noun of ["baterie", "acumulator", "acumulatoare", "battery", "batteries"]) {
    assert.deepEqual(find(noun), plural);
  }
  assert.ok(plural.every(item => item.type === "supplier" && supplierEntryPaths(item.entry).includes("batteries")));
});

test("the complete feed index finds classified battery SKUs with Romanian buyer terms", () => {
  const expected = discoverEquipment(catalog, { q: "baterie 100 Ah", kind: "supplier-entry" }, "/marketplace/batteries")
    .flatMap(item => item.type === "supplier" ? [item.entry.sku] : []);
  assert.ok(expected.length > 0);
  for (const query of ["baterie 100 Ah", "100 Ah baterii"]) {
    assert.deepEqual(searchRenogyFeed(query).map(entry => entry.sku), expected);
  }
  assert.deepEqual(searchRenogyFeed(expected[0]).map(entry => entry.sku), [expected[0]]);
  assert.deepEqual(searchRenogyFeed(""), feed.products);
});

test("Romanian 50 A charger searches preserve the exact supplier variants", () => {
  const path = "/marketplace/chargers";
  const entries = (q: string) => discoverEquipment(catalog, { q, kind: "supplier-entry" }, path)
    .flatMap(item => item.type === "supplier" ? [item.entry.sku] : []);
  const expected = entries("charger 50 A");
  assert.ok(expected.includes("46740803715329"));
  for (const query of ["încărcător 50 A", "incarcatoare 50A"]) {
    assert.deepEqual(entries(query), expected);
    assert.deepEqual(searchRenogyFeed(query).map(entry => entry.sku), expected);
  }
  assert.ok(!entries("încărcător 5 A").includes("46740803715329"));
});

test("Romanian and English photovoltaic panel searches keep the same 100 W supplier identities", () => {
  const path = "/marketplace/solar/panels";
  const supplierSkus = (q: string) => discoverEquipment(catalog, { q, kind: "supplier-entry" }, path)
    .flatMap(item => item.type === "supplier" ? [item.entry.sku] : []);
  const expected = supplierSkus("panouri solare 100 W");
  assert.ok(expected.includes("46435546988801"));
  for (const q of ["panou fotovoltaic 100W", "panouri fotovoltaice 100 W", "photovoltaic panel 100W", "photovoltaic panels 100 W"]) {
    assert.deepEqual(supplierSkus(q), expected);
    assert.deepEqual(searchRenogyFeed(q).map(entry => entry.sku), expected);
  }
});

test("Romanian controller searches preserve the MPPT supplier variants across both indexes", () => {
  const find = (q: string) => discoverEquipment(catalog, { q, kind: "supplier-entry" }, "/marketplace/solar/controllers")
    .flatMap(item => item.type === "supplier" ? [item.entry.sku] : []);
  const expected = find("charge controller MPPT");
  assert.ok(expected.includes("46435548823809"));
  for (const q of ["regulator MPPT", "controler MPPT", "regulatoare de încărcare solară MPPT"]) {
    assert.deepEqual(find(q), expected);
    assert.deepEqual(searchRenogyFeed(q).map(entry => entry.sku), expected);
  }
  assert.ok(searchRenogyFeed("regulator MPPT").every(entry => /mppt/i.test(entry.name)));
});
