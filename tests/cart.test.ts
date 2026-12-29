import { feedCartId } from "../lib/cart/renogy";
import { searchRenogyFeed, supplierEntryName } from "../lib/marketplace/supplier-discovery";
import test from "node:test";
import assert from "node:assert/strict";
import { catalog } from "../lib/affiliate/catalog";
import { isPublicMeasurementPath } from "../lib/analytics";
import { canOrder, cartPath, maxUnits, readLines, setUnits, storageKey, units } from "../lib/cart/state";
import { polishProduct, ukrainianProducts } from "../lib/cart/regions";
import { localizedPath } from "../lib/i18n/routing";
import sitemap from "../app/sitemap";

test("quantities merge by product ID, remain bounded, and remove independently", () => {
  const one = setUnits([], "renogy-panel-200", 1);
  const more = setUnits(one, "renogy-panel-200", 2);
  const both = setUnits(more, "renogy-mini-100", 3);
  assert.equal(more.length, 1);
  assert.equal(units(one), 1);
  assert.equal(units(both), 5);
  assert.equal(units(both, "renogy-panel-200"), 2);
  for (const invalid of [NaN, Infinity, 1.5, -1, maxUnits + 1]) {
    assert.deepEqual(setUnits(both, "renogy-mini-100", invalid), both);
  }
  assert.deepEqual(setUnits(both, "renogy-mini-100", 0), more);
});

test("storage cannot inject URLs, markup, duplicate quantities or invalid lines", () => {
  for (const value of [null, "null", "{", "false", "{}"]) assert.deepEqual(readLines(value), []);
  const line = { id: "renogy-mini-100", quantity: 2 };
  assert.deepEqual(readLines(JSON.stringify([
    null, {}, { ...line, href: "https://invalid.example", title: "<img>" }, line,
    { id: "<img>", quantity: 1 }, { id: "negative", quantity: -5 }, { id: "text", quantity: "5" },
  ])), [line]);
});

test("only active destination models can be selected, preserving the Romanian market gate", () => {
  const products = catalog.filter(canOrder);
  assert.ok(products.some(p => p.id === "renogy-panel-200"));
  assert.ok(products.every(p => p.kind === "product" && p.provider !== "waterdrop-eu"));
  assert.ok(!canOrder({ ...products[0], productUrl: "" }));
  assert.ok(!canOrder({ ...products[0], availability: "unavailable" }));
  assert.ok(!canOrder({ ...products[0], merchantRegion: "US" }));
  assert.equal(new URL(polishProduct.href).hostname, "sklep.ecoflow.com.pl");
  for (const [code, product] of Object.entries(ukrainianProducts)) {
    assert.equal(product.id, code);
    assert.match(product.href, /^https:\/\/(ecosoft\.ua|allpowersukraine\.com)\//);
  }
});

test("RO and EN share one market, UA and PL stay separate, carts are excluded from analytics and sitemap", () => {
  assert.equal(storageKey("ro"), storageKey("en"));
  assert.equal(new Set([storageKey("ro"), storageKey("uk"), storageKey("pl")]).size, 3);
  assert.equal(localizedPath("/cart", "en"), "/en/cart");
  assert.equal(localizedPath("/en/cart", "ro"), "/cart");
  const urls = sitemap().map(page => page.url);
  for (const l of ["ro", "en", "uk", "pl"] as const) {
    const path = cartPath(l);
    assert.equal(isPublicMeasurementPath(path + "?source=x"), false);
    assert.ok(!urls.some(url => url.endsWith(path)));
  }
});

test("the exact Renogy variant shares the reviewed line while other feed SKUs stay distinct", () => {
  assert.equal(feedCartId(searchRenogyFeed("46435567796481")[0]), "renogy-panel-200");
  assert.equal(feedCartId(searchRenogyFeed("46435544924417")[0]), "feed-46435544924417");
  for (const row of searchRenogyFeed("")) {
    if (row.kind === "parent") assert.equal(feedCartId(row), null);
    if (feedCartId(row)) assert.doesNotMatch(supplierEntryName(row), /€|\bEUR\b|[0-9]+% off/i);
  }
  const ids = searchRenogyFeed("").map(feedCartId).filter(Boolean);
  assert.equal(ids.length, new Set(ids).size);
});

test("unreachable flexible 175 W destination is excluded from both cart paths only", () => {
  const model = catalog.find(p => p.id === "renogy-flexible-175w")!;
  assert.equal(model.technicalSpecs.SKU, "RNG-175DB-H-EU");
  assert.equal(canOrder(model), false);
  assert.equal(feedCartId(searchRenogyFeed("46435549774081")[0]), null);
  for (const other of catalog.filter(p => p.provider === "renogy" && p.id !== model.id && p.kind === "product" && p.availability !== "unavailable")) {
    assert.equal(canOrder(other), true, other.id);
  }
});
