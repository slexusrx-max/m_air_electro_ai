import test from "node:test";
import assert from "node:assert/strict";
import {
  categories,
  rootCategories,
  categoryByPath,
  legacyCategories,
} from "../lib/marketplace/content";
import { catalog } from "../lib/affiliate/catalog";
import { discoverEquipment } from "../lib/marketplace/supplier-discovery";
import { validSupplierUrl } from "../lib/affiliate/suppliers";
import { guides, learnHubs } from "../lib/marketplace/guides";
import { solutions } from "../lib/marketplace/solutions";
import {
  filterEquipment,
  parseComparison,
  solarEstimate,
} from "../lib/marketplace/query";
import { estimateSystem } from "../lib/marketplace/recommendation";
import { publicRoutes } from "../lib/marketplace/routes";

import { getDictionary } from "../lib/i18n/dictionaries";
test("taxonomy has valid parents and unique reachable routes", () => {
  assert.equal(new Set(categories.map((c) => c.path)).size, categories.length);
  for (const c of categories) {
    if (c.path.includes("/"))
      assert.ok(categoryByPath(c.path.split("/").slice(0, -1).join("/")));
    assert.ok(guides.some((g) => g.slug === c.guide));
    assert.ok(solutions.some((s) => s.slug === c.solution));
    assert.ok(publicRoutes.includes(c.calculator));
  }
  for (const path of Object.values(legacyCategories))
    assert.ok(categoryByPath(path));
});
test("catalog records distinguish models from equipment classes without fabricated prices", () => {
  assert.ok(catalog.length >= 15);
  assert.equal(new Set(catalog.map((p) => p.id)).size, catalog.length);
  for (const p of catalog) {
    assert.equal(p.price, null);
    assert.equal(p.originalPrice, null);
    assert.ok(p.paths.every((path) => categoryByPath(path)));
    if (p.kind === "product") {
      assert.ok(p.sourceUrls.length);
      assert.ok(validSupplierUrl(p.productUrl, p.provider));
    } else assert.equal(p.brand, "Equipment class");
  }
});
test("every primary equipment family has a model or a useful planning class", () => {
  for (const category of rootCategories) {
    const records = catalog.filter((product) => product.paths.includes(category.path));
    assert.ok(records.length > 0, `${category.path} must not be an empty primary family`);
    assert.ok(guides.some((guide) => guide.slug === category.guide));
    for (const record of records) {
      assert.ok(record.compatibility.en.length > 50);
      assert.ok(record.compatibility.ro.length > 50);
    }
  }
  const ev = catalog.find((product) => product.id === "ac-ev-charging-class")!;
  assert.equal(ev.kind, "equipment-class");
  assert.equal(ev.productUrl, "");
  assert.equal(ev.affiliateUrl, "");
  assert.equal(ev.price, null);
  assert.deepEqual(ev.sourceUrls, []);
  for (const field of ["voltage", "power", "current", "capacityAh", "capacityWh"])
    assert.equal(ev.facets[field], undefined, `${field} is not fixed for an EV equipment class`);
  assert.ok(publicRoutes.includes(`/marketplace/products/${ev.slug}`));
  assert.ok(filterEquipment(catalog, { q: "EV" }).some((product) => product.id === ev.id));
});
test("search covers spaced units, compact units, brands, use cases and Romanian", () => {
  for (const q of ["100 Ah", "100Ah", "Renogy", "RV", "acumulatoare", "200W"]) {
    const results = filterEquipment(catalog, { q });
    assert.ok(results.length, q);
  }
  assert.ok(filterEquipment(catalog, { q: "baterie" }).length);
  assert.equal(filterEquipment(catalog, { q: "no-such-model-999" }).length, 0);
});
test("exact model searches tolerate compact and hyphenated names without bypassing filters", () => {
  for (const q of ["BLUETTI Elite100V2", "Elite-100V2", "BLUETTI Elite 100 V2"]) {
    assert.deepEqual(filterEquipment(catalog, { q }).map(product => product.id), ["bluetti-elite-100-v2"]);
  }
  for (const query of [
    { q: "BLUETTI Elite100V3" },
    { q: "Elite100V2", brand: "PECRON" },
    { q: "Elite100V2", power: "600" },
    { q: "Elite100V2", kind: "equipment-class" },
  ]) {
    assert.deepEqual(filterEquipment(catalog, query), []);
  }
});
test("filters intersect and never infer missing feature values", () => {
  const results = filterEquipment(catalog, {
    voltage: "12",
    capacityAh: "100",
  });
  assert.deepEqual(results.map(product => product.id), ["renogy-mini-100", "renogy-duoheat-core-mini-100ah"]);
  assert.ok(
    results.every(
      (p) => p.facets.voltage === "12" && p.facets.capacityAh === "100",
    ),
  );
  assert.equal(filterEquipment(catalog, { bluetooth: "yes" }).length, 0);
  assert.equal(filterEquipment(catalog, { power: "999999" }).length, 0);
});
test("comparison removes invalid and duplicate IDs and caps at four", () => {
  const ids = [
    catalog[0].id,
    catalog[0].id,
    "invalid",
    ...catalog.slice(1, 7).map((p) => p.id),
  ].join(",");
  assert.equal(parseComparison(ids, catalog).length, 4);
  assert.equal(parseComparison("invalid", catalog).length, 0);
});
test("solar equation and invalid values", () => {
  assert.equal(solarEstimate(3000, 3.5, 0.75), 1143);
  assert.equal(solarEstimate(1000, 4, 1), 250);
  for (const args of [
    [0, 4, 0.8],
    [1000, 0, 0.8],
    [1000, 4, 0],
    [1000, 4, 1.1],
    [Infinity, 4, 0.8],
    [1000, 13, 0.8],
  ])
    assert.equal(solarEstimate(...(args as [number, number, number])), null);
});
test("recommendation keeps continuous and starting power separate", () => {
  const result = estimateSystem(250, 500, 4)!;
  assert.equal(result.loadWh, 1000);
  assert.equal(result.batteryWh, 1400);
  assert.equal(result.inverterW, 400);
  assert.equal(result.surgeW, 600);
  assert.equal(estimateSystem(500, 250, 4), null);
  assert.equal(estimateSystem(0, 0, 4), null);
  assert.equal(estimateSystem(100, 200, 169), null);
});
test("all learning and solution links are valid and bilingual", () => {
  assert.ok(guides.length >= 15);
  assert.equal(solutions.length, 8);
  for (const g of guides) {
    assert.ok(categoryByPath(g.category));
    assert.ok(solutions.some((s) => s.slug === g.solution));
    assert.ok(learnHubs.some((h) => h.slug === g.hub));
    assert.ok(g.sections.length >= 3);
    for (const s of g.sections) {
      assert.ok(s.body.en.length > 100);
      assert.ok(s.body.ro.length > 100);
    }
  }
  for (const s of solutions) {
    assert.ok(s.categories.every((c) => categoryByPath(c)));
    assert.ok(s.guides.every((slug) => guides.some((g) => g.slug === slug)));
  }
});
test("Romanian is available without removing English or saved Ukrainian locale", () => {
  for (const locale of ["ro", "en", "uk"] as const) {
    const t = getDictionary(locale);
    assert.equal(t["locale.code"], locale);
    assert.ok(t["backup.assumptions"]);
  }
  assert.equal(getDictionary("ro")["auth.login"], "Autentificare");
});

test("brand filtering intersects technical filters and rejects unknown brands", () => {
  const results = filterEquipment(catalog, { brand: "Renogy", capacityAh: "100" });
  assert.ok(results.length > 0);
  assert.ok(results.every(p => p.brand === "Renogy" && p.facets.capacityAh === "100"));
  assert.equal(filterEquipment(catalog, { brand: "unknown-brand" }).length, 0);
});
test("catalog sorting preserves source order and returns only filtered records", () => {
  const before = catalog.map(p => p.id);
  const byName = filterEquipment(catalog, { brand: "Renogy", sort: "name" });
  assert.deepEqual(byName.map(p => p.name), byName.map(p => p.name).sort((a, b) => a.localeCompare(b, "en", { numeric: true })));
  const models = filterEquipment(catalog, { sort: "models" });
  const firstClass = models.findIndex(p => p.kind !== "product");
  assert.ok(models.slice(firstClass).every(p => p.kind !== "product"));
  assert.deepEqual(catalog.map(p => p.id), before);
  assert.deepEqual(filterEquipment(catalog, { sort: "unknown" }).map(p => p.id), before.filter(id => id !== "battery-lfp-100"));
});

// Manufacturer codes and the numeric feed IDs should resolve to the same reviewed models.
test("documented manufacturer SKUs resolve to the exact reviewed model, not a similar variant", () => {
  for (const [sku, id] of [
    ["RBT12100LFP-M-EU", "renogy-mini-100"],
    ["RBT12200LFP-M-EU", "renogy-mini-200"],
    ["RBC50D1S-EU", "renogy-dcc50"],
    ["R-INVT-PUH1-101235-EU", "renogy-inverter-1000"],
    ["RBC20D1U-EU", "dc-dc-charger-20a"],
    ["RBT12200LFP-BT-EU", "renogy-pro-smart-200ah"],
    ["RSP200DC-EU", "renogy-panel-200"],
    ["RBT12100LFP-H-EU", "renogy-duoheat-core-mini-100ah"],
    ["RSP200DC-ASRx2-ZB-EU", "renogy-shadowflux-200w-2pack"],
  ]) {
    for (const q of [sku, ` ${sku.toLowerCase()} `, `Renogy  ${sku.toLowerCase()}`]) {
      assert.deepEqual(filterEquipment(catalog, { q, kind: "product" }).map(p => p.id), [id]);
      assert.deepEqual(discoverEquipment(catalog, { q }).map(r => r.type === "reviewed" ? r.product.id : r.entry.sku), [id]);
      assert.deepEqual(discoverEquipment(catalog, { q, brand: "Waterdrop" }), []);
      assert.deepEqual(discoverEquipment(catalog, { q, kind: "supplier-entry" }), []);
    }
  }
  assert.deepEqual(discoverEquipment(catalog, { q: "RSP200DC-EU", power: "400" }), []);
  assert.deepEqual(discoverEquipment(catalog, { q: "RBT12100LFP-M-EU", selfHeating: "Yes" }), []);
  // The known numerical feed identifiers still resolve to the same model.
  for (const [q, id] of [["46545423761665", "renogy-mini-100"], ["46435567796481", "renogy-panel-200"], ["46720406716673", "renogy-mini-200"], ["46740803715329", "renogy-dcc50"]]) {
    assert.deepEqual(discoverEquipment(catalog, { q }).map(r => r.type === "reviewed" ? r.product.id : r.entry.sku), [id]);
  }
});

test("standard Renogy models stay distinct from Bluetooth and monitor bundles", () => {
  const ids = (q: string) => discoverEquipment(catalog, { q }).map(r => r.type === "reviewed" ? r.product.id : r.entry.sku);
  assert.deepEqual(ids("DCC50S"), ["renogy-dcc50"]);
  assert.ok(!ids("RBC50D1S-BT-EU").includes("renogy-dcc50"));
  assert.ok(!ids("RBC20D1U-BT2-EU").includes("dc-dc-charger-20a"));
  assert.ok(!ids("RBT12200LFP-M-RBM-EU").includes("renogy-mini-200"));
  assert.deepEqual(discoverEquipment(catalog, { q: "Renogy RBC50D1S-EU", current: "30" }), []);
  assert.deepEqual(discoverEquipment(catalog, { q: "RBT12200LFP-M-EU", capacityAh: "100" }), []);
});
