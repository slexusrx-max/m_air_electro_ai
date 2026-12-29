import test from "node:test";
import assert from "node:assert/strict";
import { loadSupplierComponent } from "./helpers.mjs";

test("feed links prefer exact issued SKU mappings and preserve ordinary fallback", () => {
  const entry = { sku: "46435544826113", url: "https://eu.renogy.com/products/example", kind: "variant" };
  const variantUrl = new URL(entry.url);
  variantUrl.searchParams.set("variant", entry.sku);
  const exactVariantUrl = variantUrl.href;

  for (const tracked of [false, true]) {
    const href = tracked ? "https://renogy.sjv.io/issued" : entry.url;
    const calls = [];
    const { RenogyFeedLink } = loadSupplierComponent("components/marketplace/renogy-feed-link.tsx", {
      "@/lib/affiliate/suppliers": { validSupplierUrl: () => true },
      "@/lib/affiliate/providers/renogy": {
        renogyLink: url => {
          calls.push(url);
          return url === exactVariantUrl && tracked
            ? { href, tracked: true }
            : { href: url, tracked: false };
        },
      },
    });
    for (const ro of [true, false]) {
      const result = RenogyFeedLink({ entry, ro, children: "Visit" });
      assert.equal(result.props.href, href);
      assert.equal(result.props["data-tracking-status"], tracked ? "active" : "ordinary");
      assert.equal(result.props["data-supplier-product"], "renogy-feed-46435544826113");
      assert.equal(result.props["data-supplier-language"], ro ? "ro" : "en");
      assert.equal(result.props.rel.includes("sponsored"), tracked);
      assert.equal(result.props.children.join("").includes(ro ? "link afiliat" : "affiliate link"), tracked);
    }
    assert.deepEqual(calls, tracked
      ? [exactVariantUrl, exactVariantUrl]
      : [exactVariantUrl, entry.url, exactVariantUrl, entry.url]);
  }
});

test('all real feed rows keep valid supplier inputs and unknown variants fall back safely', async () => {
  const { validSupplierUrl } = await import('../lib/affiliate/suppliers.ts');
  const { createRequire } = await import('node:module');
  const require = createRequire(import.meta.url);
  const feed = require('../data/renogy-feed-variants.json');
  const reviewed = require('../data/renogy-reviewed-links.json');
  let recovered = 0, paused = 0;
  const { RenogyFeedLink } = loadSupplierComponent('components/marketplace/renogy-feed-link.tsx', {
    '@/lib/affiliate/suppliers': { validSupplierUrl },
    '@/lib/affiliate/providers/renogy': { renogyLink: url => {
      assert.ok(validSupplierUrl(url, 'renogy'), `Unreviewed variant sent to strict resolver: ${url}`);
      return {href:reviewed[url] ?? url,tracked:Boolean(reviewed[url])};
    } },
  });
  for (const entry of feed.products) {
    const exact = `${entry.url}?variant=${entry.sku}`;
    for (const ro of [true,false]) {
      const result = RenogyFeedLink({entry,ro,children:'Visit'});
      if (entry.sku === "46435549774081") {
        assert.ok(reviewed[exact], "Keep the issued mapping in the audit record");
        assert.equal(result.props.href, undefined);
        assert.equal(result.props.id, "renogy-feed-46435549774081");
        if (ro) paused++;
      } else if (reviewed[exact]) {
        assert.equal(result.props.href, reviewed[exact]);
        if (ro) recovered++;
      }
    }
  }
  assert.equal(paused, 1);
  assert.equal(recovered, 11);
});

test('new issued solar links select nine exact variants and three actual parent rows', async () => {
  const { validSupplierUrl } = await import('../lib/affiliate/suppliers.ts');
  const { createRequire } = await import('node:module');
  const require = createRequire(import.meta.url);
  const feed = require('../data/renogy-feed-variants.json');
  const issued = require('../data/renogy-issued-solar-links-2026-11-04.json');
  const mappings = Object.fromEntries(issued.map(link => [link.source, link.href]));
  for (const enabled of [true, false]) {
    const calls = [];
    const { RenogyFeedLink } = loadSupplierComponent('components/marketplace/renogy-feed-link.tsx', {
      '@/lib/affiliate/suppliers': { validSupplierUrl },
      '@/lib/affiliate/providers/renogy': { renogyLink: url => {
        calls.push(url);
        assert.ok(validSupplierUrl(url, 'renogy'));
        return { href: enabled && mappings[url] ? mappings[url] : url, tracked: enabled && Boolean(mappings[url]) };
      } },
    });
    for (const mapping of issued) {
      const entry = feed.products.find(entry => entry.sku === mapping.feedSku);
      const result = RenogyFeedLink({ entry, ro: false, children: 'Visit' });
      assert.equal(result.props.href, enabled ? mapping.href : entry.url, mapping.feedSku);
      assert.equal(result.props['data-tracking-status'], enabled ? 'active' : 'ordinary');
      if (mapping.kind === 'parent') assert.ok(!calls.includes(`${entry.url}?variant=${entry.sku}`));
    }
  }
});
