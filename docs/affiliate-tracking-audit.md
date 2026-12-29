# Affiliate tracking audit — 27 October 2026

## 29 December 2026 — flexible 175 W hold

The [Renogy EU family page](https://eu.renogy.com/products/175-watt-12-volt-flexible-monocrystalline-solar-panel) and [variant 46435549774081](https://eu.renogy.com/products/175-watt-12-volt-flexible-monocrystalline-solar-panel?variant=46435549774081) returned HTTP 404. The issued link encodes this target. No tracking redirect was followed. Preserve the historical register and mapping for audit. Suppress the outgoing link, source and cart controls for RNG-175DB-H-EU until the exact product and issued destination are revalidated. Expected production feed coverage is 226 active, 138 ordinary and one disabled entry. Verify all 365 against the register with the single documented exception. This does not establish a lost commission.

## Historical evidence — 24 November 2026

Production baseline: GitHub main `a3bce0776fe542b0dcea91d9e14863ac6e77cffc`, [Vercel deployment](https://vercel.com/m-air-electro-ai/m-air-electro-ai/DE2XAPDwGHiaqjenLLAoRDt8A1w7). Eight [EN catalog pages](https://mairelectroai.com/en/renogy/catalog) returned HTTP 200. The [rendered-link register](affiliate-renogy-feed-links.csv) matched all 365 unique SKUs by href and status: 227 active and 138 ordinary. The [equipment queue](renogy-equipment-link-queue-2026-11-05.csv) still has 26 ordinary SKUs across seven destination families, with every live href matching the queue. These counts cover the supplier feed. Product-detail model counts are recorded separately.

Waterdrop's RO and EN pages each showed 32 blocked notices (repeated placements), and the two-model EN comparison showed two. These surfaces had zero active supplier CTAs. PECRON and BLUETTI have no new programme/link evidence in this review. A static EN/RO search for `BLUETTI Elite100V2` rendered its existing ordinary exact-model link.

| Evidence | Latest verified state |
| --- | --- |
| Published affiliate href | Renogy live register matched 365/365. Waterdrop regional restriction verified on the sampled pages. |
| Site-side outbound event receipt | GA4 production setup was accepted on 5 November. Actual website-event receipt remains unverified. |
| Affiliate network clicks | Historical Impact report for 21 October–3 November recorded Renogy 19 and Waterdrop DE 6, possibly including internal tests. Current counts and placement breakdown are unknown. |
| Attributed action | Historical report recorded zero actions in that window. Current actions are unknown. |
| Confirmed commission and payout | No current confirmation for either stage. |

Gmail review found a Renogy EU newsletter dated 23 November and no substantive new reply from the four monitored partners, including the Ukraine enquiries. The existing Renogy Ukraine case still requires exact model(s) and destination postcode before delivery and cost can be confirmed. EU forwarding, discounts and commission each require separate confirmation. Renogy Romania eligibility remains confirmed. No supplier or tracking URL was requested during these checks.

## 6 November 2026 — historical reconciliation

Current main/production baseline: 215d028e3b742ce31f82722b35fd775827230fda / READY dpl_Fn6hX3Qg5WxYGAiX8RiHcGDeHUL5. Fresh first-party feed HTML: eight HTTP 200 pages, **365 unique SKUs / 227 active / 138 ordinary**. This supersedes earlier 215/150 feed counts. [Exact queue](renogy-equipment-link-queue-2026-11-05.md): 26 ordinary equipment identities across seven merchant families; all current destinations match. No tracking endpoint followed or new link issued.

Measurement: the [5 November GA4 acceptance](ga4-activation-2026-11-04.md) confirms actual-ID deployment, consent/privacy QA, key-event configuration and Search Console link. Actual website event receipt remains unverified. Earlier unconfigured/no-account and sign-in-wall statements below are historical. The [4 November mission](monetization-mission-2026-11-04.md) reports Impact 21 October–3 November: Renogy 19 clicks/0 actions, Waterdrop DE 6/0; historical, may include internal tests, not unique customers. No fresh network or financial report obtained in this cycle. Attributed actions, confirmed commission and payout remain distinct; no payment-profile or banking change.

The later owner photo restoration is preserved: 50 model photographs displayed, 14 withheld; see README and dated restoration evidence. No new licence/approval claim. Waterdrop regional gates remain unchanged. Ukraine delivery is not confirmed by Renogy's 6 November referral to support; an enquiry is already sent. No duplicate mail or eligibility enquiry.

## Historical state — checked 4 November 2026

This section supersedes historical rendered-link counts below. Main 335693d8472f87c63cf711c7f13195aee60448f5 matches READY production dpl_GKELW6rYd5zJxd8otxNJ5MU1yL2q. All 77 sitemap detail routes returned HTTP 200. They include 64 models and 13 equipment/planning classes. Class-page alternative cards are not counted as additional models. See [dated canonical register](affiliate-canonical-links-2026-11-04.csv).

| Provider | Active affiliate model CTAs | Ordinary model CTAs | Blocked regional offer notices | Network reporting |
|---|---:|---:|---:|---|
| Renogy EU | 18 | 1 | 0 | Click/action/confirmed commission/payout unverified |
| Waterdrop DE | 0 | 0 | 16 | Disabled in this site's supplier CTA; EU programme/links outstanding |
| PECRON EU | 0 | 23 | 0 | No tracking activation verified |
| BLUETTI EU | 0 | 6 | 0 | No tracking activation verified |

The 16 Waterdrop records include the archived model. Official editorial source links remain ordinary documentation links; they are outside supplier-CTA totals. RO/EN Waterdrop landings each rendered 32 repeated blocked notices (cards and table), zero Waterdrop supplier anchors. RO G3P600/G3P800 comparison rendered two blocked notices, zero Waterdrop supplier anchors. This reflects the deliberate 3 November regional block, not a new outage or a new programme approval. Historic 15-active-Waterdrop counts and the 28 October preserve-active-CTA instruction below are superseded for public Romanian/EU supplier surfaces. Stored mappings and earlier evidence remain historical; do not reactivate without verified regional programme/link evidence.

Fresh Renogy feed check: all eight pages returned 200, 365 unique SKU rows, 215 active/150 ordinary. These feed rows are not additional canonical models and the two counts must not be added. No external merchant or tracking URL requested. Technical href status does not establish a recorded click, action, confirmed commission or payout. No bank/tax/profile change.

## Baseline and evidence
GitHub main and Vercel production match `88ff839453c1987ab688c1edf359a15a39b37b51`, tree `8883a1d78a537bc3ff73cecf7c6135334f4d1600`; deployment READY. Local working tree was clean before this change. Existing catalogue/design/RO/EN retained. No test orders or bulk tracking clicks performed.

Production homepage HTML: 63 active canonical product CTAs: Renogy 18 tracked + 1 ordinary; Waterdrop 15 tracked; PECRON 23 ordinary; BLUETTI 6 ordinary. This excludes one archived Waterdrop record (64 total catalogue records). See affiliate-canonical-links.csv. “Tracked” here describes rendered approved mapping, NOT an Impact-reported click or commission.

All eight pages of /en/renogy/catalog fetched on our domain only: 365 unique SKU rows, all previously rendered ordinary merchant URLs and lacked supplier analytics data attributes. Marketplace/search SupplierEntryCard had the same bypass. This is a confirmed implementation gap: these surfaces ignored existing approved mappings.

## Fix
A shared server-rendered RenogyFeedLink now resolves the exact feed URL through existing renogyLink and all existing approval/activation/origin gates. Both feed index and Marketplace/search reuse it. Adds public SKU identity, supplier/category/language and tracking/disclosure status to the existing delegated analytics handler. Active links visibly disclose affiliate status. No click interception, new tracking service, cookies or conversion pixel. Unmapped variants remain ordinary; no guessed IDs, SKU substitution or new deep links.

Static exact-source mapping coverage: 186 of 365 feed rows match already-reviewed mappings; 179 do not. Expected after activation: 186 tracked and 179 ordinary. See affiliate-renogy-feed-links.csv; this is exact mapping coverage until production is checked after deployment. Unmapped rows need exact programme-issued links, not a guessed conversion.

## Financial evidence matrix
| Programme | A link shape/source | B local collector receipt | C Impact clicks | G attributed actions | D confirmed/paid commission |
|---|---|---|---|---|---|
| Renogy EU 14864 / publisher 7767803 | Reviewed mappings + baseline production hrefs; no new merchant click this audit | Unverified; collector unconfigured | Unverified; sign-in wall | Unverified | Unverified |
| Waterdrop DE | 15 production tracked links; independently gated | Unverified; collector unconfigured | Unverified; sign-in wall | Unverified | Unverified |
| PECRON | 23 ordinary links; no commission claim | Unverified | Programme activation unconfirmed | Unverified | Unverified |
| BLUETTI | 6 ordinary links; last Awin status pending | Unverified | Awin, not assumed Impact | Unverified | Unverified |

The current Impact browser tab is a login form. No authenticated click/action, contract or payout reports could be read. No reporting period/timezone or earnings amount is invented. The site’s Europe/Bucharest presentation timezone is not proof of Impact report timezone. Renogy Romania eligibility is already confirmed and not reopened. Ukraine delivery/commission is a separate outstanding enquiry.

Vercel environment metadata contains affiliate flags/mappings but no NEXT_PUBLIC_PLAUSIBLE_DOMAIN. Existing trackEvent therefore returns before sending. This is a measurement configuration blocker, not evidence of missing Impact attribution. Do not configure a domain against a nonexistent subscription/project. A legitimate existing collector/project and receipt verification are needed; no service was purchased. Consent, DNT, GPC and automation exclusion remain unchanged. Existing native anchor navigation works independently of analytics. Site event counts must not be equated with Impact unique clicks.

SubId/SharedId granularity has NOT been verified in the account. No manual parameter rewrite was added to opaque issued links. Obtain platform-generated labelled links/API settings, preserve advertiser metadata, and compare matching dates/timezones/definitions in Performance by Sub ID & Shared ID. Current attribution window, coupons, reversals, excluded SKUs, paid channel restrictions and payment-profile blockers remain unverified until authenticated contract/profile access. Bank/tax data untouched.

## Verification and remaining work
TypeScript passed before build. 19 existing affiliate/Renogy tests and one new feed-link regression passed (gated href, RO/EN disclosure and public identifiers). Targeted ESLint: no errors; existing img performance warning. Catalogue validation: 77 records,64 models/products,64 photos,no errors. Local Turbopack build fails because existing node_modules symlink exits its root; webpack build is used instead. CI/preview/production results must be checked before claiming delivery. Mobile visual inspection and real collector receipt have not yet been verified. No claim of full commission readiness.

To finish external verification: sign into the existing Impact publisher account, inspect contracts/click/action reports and payment-profile status, generate approved placement labels, perform the smallest supported marked click test, and agree any conversion test with the manager before spending. Record test timestamp, programme, label, report filter/timezone and result. Do not poll tracking URLs. No sale is required to prove a technical link fix; a sale/action is required to prove conversion attribution.

## Verified release result
Fix merged in PR #34, application commit aa39c50a0b48604f97c3c70d8f80111ddeea926e; Vercel production deployment dpl_G2sYc4uUWFWERX3R5tCkkhh7Fd2X is READY. All eight production feed pages returned HTTP 200. Actual rendered coverage: **200 tracked / 165 ordinary / 365 unique SKU rows**. Production environment exact mappings add coverage beyond the repository-only estimate of 186/179 above. The CSV now records the actual rendered public links. All explicit deep-link u destinations matched the pre-release source for the same SKU. No tracking links were followed in bulk. Opaque shortlinks have not been newly resolved during this audit.

All **149 unit tests passed**. Webpack build, post-build TypeScript, catalogue validation and targeted lint completed; only the existing img performance warning remains. Preview HTTP 200 showed 48 ordinary links with public SKU attributes, confirming preview's disabled activation gate. Production browser showed marked affiliate links, correct public SKU attributes, real photos and visible disclosure; screenshot impact-feed-fix-20261027.jpg. Browser search submission did not establish a filtered-result transition in this run, so no successful search-filter test is claimed. Mobile browser testing unavailable (Playwright Chromium binary absent); not reported as passed.

Secure Impact sign-in was offered and declined. No network-recorded clicks, actions, contract rules, payout eligibility or earnings could be verified. This is a partial attribution audit with a deployed routing fix, not confirmation that commissions are accruing. No paid order, self-purchase or artificial revenue event created. Plausible remains unconfigured; no first-party event receipt claimed.


## 28 October 2026 — Waterdrop regional scope correction

Partner clarification received 28 October at 11:22 Europe/Bucharest: the existing DE programme covers German orders only. Romania requires its separate EU store and affiliate programme. The partner-reply watcher already handled this message; no duplicate email, application or notification issued by this cycle. Source: Waterdrop Affiliate Team reply in the existing Ukraine/eligibility thread, Gmail message 1a181d188c31652f. No private email body retained.

DE tracking URL validity must not be described as Romanian commission eligibility. Preserve the 15 active DE mappings and one archived ordinary model; label every shared Waterdrop supplier CTA as DE / Germany only, including comparisons, product cards and detail pages. Brand-page metadata and pre-product notice now state the separate EU requirement. Do not invent an EU merchant URL, migrate exact variants, disable working German attribution or activate EU tracking without issued links. No network click, action, commission or payout verified in this run. Renogy Romania eligibility remains confirmed and untouched.


## 29 October 2026 — exact SKU follow-up (PR #41)

Continue the existing draft, not a replacement implementation. Feed entries had only their base product URL passed to the resolver; 12 already-reviewed variant mappings were unused. Prefer an existing exact SKU variant mapping only after validSupplierUrl accepts the reviewed variant and renogyLink returns tracked. Otherwise preserve the existing parent/ordinary link. Guarding before the strict resolver prevents unreviewed raw variants from throwing during server rendering; reproduced with the real 365-row feed and fixed before release.

Baseline freshly checked: all eight pages 200, 365 unique SKUs, 200 active/165 ordinary. No network click generated. Post-release counts follow in growth-log. Link correctness/HTML activation remains level A only; analytics receipt, Impact clicks, actions, confirmed commission and payout are not established by this change. Renogy Romania eligibility is closed/confirmed. Waterdrop Germany-only scope and all independent gates remain unchanged.


Release verified 29 October: PR #41 merged to f6ba84a926f66a853f83ead265b0223b125e74cb; production dpl_6EwzzPzA3eTBekasZoC4Fn7djPh2 READY. Preview dpl_BPeJasrPd6c3igd45XN8DP2hyWs6 READY, RO/EN feed pages returned 200 with 48 rows. Final production crawl: all eight EN pages HTTP 200, 365 unique SKU rows, **215 tracked/150 ordinary**. Exactly 15 hrefs changed from ordinary to active; the other 350 hrefs unchanged. All 12 expected repository-issued links match exactly. Three additional exact variant links came from existing production configuration; each was corroborated byte-for-byte against the corresponding canonical model CTA on baseline deployment dpl_6mdccKgpo1VXAgxDZ27bHMY5i3F1 (Mini 100, Mini 200, DCC50S). Initial 12-link estimate was repository-only, not the final runtime count. No new Impact URL generated. CSV register refreshed.

Desktop browser verified exact SKU 46435546497281 finds one item, affiliate href retains the exact variant and RO/EN switching preserves the query. Optional analytics rejected during verification; no merchant CTA clicked. Screenshot renogy-sku-card-20261029.jpg. No mobile check claimed this run, and no actual Impact click/action/commission/payout receipt verified. Post-build TypeScript passed. Rollback remains the pre-package application deployment above; no newer unrelated code is reverted by these documentation updates.


## 2 November 2026 — status reconciliation

Fresh static production check: all eight feed pages 200, 365 unique SKUs, 215 active/150 ordinary, unchanged from 29 October. Level A HTML/mapping evidence only; no Impact click/action/commission/payout receipt obtained. Renogy message 1a19a30e24a27289 directs the publisher to create the 12 requested solar parent/variant links in Impact and obtain variant guidance from Impact Support. It supplies no issued links. Those requested records are distinct from the 12 existing mappings recovered by PR #41 and belong within the 150 ordinary rows. Preserve exact destinations and gates; do not construct URLs by reusing an ad ID or modifying opaque links. Existing partner watcher handles notification; no duplicate correspondence. Search Console request is separately blocked by Markifact credits, not proof of zero search performance or broken attribution.
