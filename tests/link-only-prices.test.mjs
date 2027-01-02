import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { loadSupplierComponent } from "./helpers.mjs";

test("merchant price CTA ignores even a supplied fresh price and preserves affiliate href", () => {
  const { SupplierLinksProvider, SupplierPrice } = loadSupplierComponent("components/marketplace/supplier-link.tsx");
  const product = { id: "test-model", provider: "renogy", category: "solar", merchant: "Renogy EU", productUrl: "https://eu.renogy.com/products/example" };
  for (const ro of [true, false]) {
    const html = renderToStaticMarkup(createElement(SupplierLinksProvider, {
      links: { "test-model": { href: "https://renogy.sjv.io/issued", tracked: true } },
      prices: { "test-model": { amount: 9876.54, currency: "EUR", retrievedAt: "2026-10-27T12:00:00Z", merchantSku: "123", provider: "renogy" } },
    }, createElement(SupplierPrice, { product, ro, prominent: true })));
    assert.ok(html.includes("https://renogy.sjv.io/issued"));
    assert.ok(html.includes('data-tracking-status="active"'));
    assert.ok(html.includes(ro ? "Vezi prețul actual" : "See current price"));
    assert.ok(!html.includes("9876") && !html.includes("€") && !html.includes("EUR"));
  }
});

test("paused 175 W never falls through to either issued or ordinary link", () => {
  const { SupplierLinksProvider, SupplierPrice } = loadSupplierComponent("components/marketplace/supplier-link.tsx");
  const product = { id: "renogy-flexible-175w", provider: "renogy", productUrl: "https://eu.renogy.com/products/175-watt-12-volt-flexible-monocrystalline-solar-panel?variant=46435549774081" };
  for (const ro of [true, false]) for (const tracked of [true, false]) {
    const links = tracked ? { [product.id]: { href: "https://renogy.sjv.io/issued", tracked } } : {};
    const html = renderToStaticMarkup(createElement(SupplierLinksProvider, { links, prices: {} },
      createElement(SupplierPrice, { product, ro, prominent: true })));
    assert.match(html, /data-tracking-status="disabled"/);
    assert.match(html, /175 W/);
    assert.doesNotMatch(html, /href=|sponsored|<a /);
  }
});

test("PECRON EU holds override fallback and supplied links without affecting F1000LFP", () => {
  const { SupplierLinksProvider, SupplierPrice } = loadSupplierComponent("components/marketplace/supplier-link.tsx");
  for (const [model, slug] of [["E1000LFP", "pecron-e1000lfp-portable-power-station"], ["E300LFP", "pecron-e300lfp-solar-power-and-generator"], ["E600LFP", "pecron-e600lfp"], ["F1000LFP", "pecron-f1000lfp"]]) {
    const product = { id: "pecron-" + model.toLowerCase(), provider: "pecron-eu", productUrl: "https://eu.pecron.com/products/" + slug };
    for (const ro of [true, false]) for (const tracked of [true, false]) {
      const links = tracked ? { [product.id]: { href: "https://invalid.example/test", tracked } } : {};
      const html = renderToStaticMarkup(createElement(SupplierLinksProvider, { links, prices: {} },
        createElement(SupplierPrice, { product, ro })));
      if (model === "F1000LFP") {
        assert.ok(html.includes(tracked ? links[product.id].href : product.productUrl));
        continue;
      }
      assert.ok(html.includes(model));
      if (model === "E600LFP") assert.ok(html.includes(ro ? "nu este confirmată" : "is not confirmed"));
      assert.match(html, /data-supplier="pecron-eu"/);
      assert.match(html, /data-tracking-status="disabled"/);
      assert.doesNotMatch(html, /href=|sponsored|<a |Renogy/);
    }
  }
});

test("model-specific supplier CTA keeps exact href, affiliate disclosure and market gates", () => {
  const { SupplierLinksProvider, SupplierPrice } = loadSupplierComponent("components/marketplace/supplier-link.tsx");
  const product = { id: "mini", provider: "renogy", merchant: "Renogy EU", productUrl: "https://eu.renogy.com/products/example" };
  for (const ro of [true, false]) for (const tracked of [true, false]) {
    const modelLabel = ro ? "Renogy Core Mini 100 Ah · 1 baterie" : "Renogy Core Mini 100 Ah · 1 battery";
    const links = tracked ? { mini: { href: "https://renogy.sjv.io/issued", tracked: true } } : {};
    const html = renderToStaticMarkup(createElement(SupplierLinksProvider, { links, prices: {} },
      createElement(SupplierPrice, { product, ro, modelLabel, prominent: true })));
    assert.ok(html.includes(modelLabel));
    assert.ok(html.includes(tracked ? links.mini.href : product.productUrl));
    assert.equal(html.includes("sponsored"), tracked);
    assert.equal(html.includes(ro ? "(link afiliat)" : "(affiliate link)"), tracked);
    const blocked = renderToStaticMarkup(createElement(SupplierLinksProvider, { links, prices: {} },
      createElement(SupplierPrice, { product: { ...product, provider: "waterdrop-eu" }, ro, modelLabel })));
    assert.match(blocked, /data-market-status="blocked-romania"/);
    assert.doesNotMatch(blocked, /href=|sponsored|<a /);
  }
});
