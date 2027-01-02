# Growth backlog

Updated 16 November 2026. Audience: Romania/EU; Romanian primary, English supported. Owner: Stanislav Zavizion, independent publisher. No public numerical prices, discount promises or stock; purchases at merchants.

5 November measurement update: [verified GA4 activation](ga4-activation-2026-11-04.md) supersedes the service/project blocker below. Production uses the actual ID with consent and automation guards; two key events and the existing Search Console link are configured. Landing-page search report for 8 October–4 November: 359 impressions, 0 clicks, average position 30.52. These are search metrics, not measured website sessions. Next: verify legitimate GA4 event receipt and finish only needed reporting definitions; do not recreate the property, stream or link. The historical Markifact credit blocker does not prevent the now-working authenticated Google search-report UI. Live scheduler status is still unverified despite the historical regular-execution description below.

| Priority | Hypothesis / task | Evidence and next verification | State |
|---|---|---|---|
| P0 | Waterdrop Romania requires separate EU programme | Partner clarification 28 October: DE programme/store Germany only. 3 November release now blocks all 16 Waterdrop supplier CTAs on the Romania/EU site; official source links remain ordinary documentation. 4 November RO/EN landings and comparison confirmed zero supplier anchors; keep stored mappings unchanged. Obtain actual EU approval and exact links before activating Romanian tracking. No repeated enquiry | Regional CTA block verified; EU activation outstanding |
| P0 | Verify Impact-recorded clicks, actions and payout separately | 4 November authenticated Performance by Brand refresh for 21 October–3 November: Renogy 19 clicks/0 actions; Waterdrop DE 6/0; total 25/0. Not unique customers; internal tests may be included. No approved/reversed commission or payout report obtained. Renogy Romania eligibility remains confirmed | Click/action baseline refreshed; financial evidence outstanding |
| P0 | Prepare capped Romania paid-search pilot | Owner cap EUR 50 total after checks. Draft in ads-ro-pilot-2026-10-28.md. Renogy/Waterdrop paid-channel questions sent; Google Ads account/billing, network reports and measurement still unresolved. No spend | Prepared, NOT launched |
| P0 | Activate legitimate first-party measurement | Consent-gated Google tag shipped in PR #40/#42. Plausible absent in last inspected env. Actual service receipt/report remains unverified; preserve consent/DNT/GPC/automation and do not invent a project or buy services | Production configuration accepted; legitimate receipt outstanding |
| P1 | Enforce link-only public pricing | Public UI could display fresh price values despite owner rule; remove rendering and public-page feed requests, preserve affiliate resolution | Published in PR #35 |
| P1 | Recover from empty catalogue results | Add visible Clear all filters / Resetează toate filtrele to current catalogue path, preserving locale | Published in PR #35 |
| P1 | Mobile search, filters, finder, compare, supplier journey | 28 October: 17 production browser tests passed, including RO/EN calculator/finder/compare at 390/430px, exact-SKU search, feed accessibility and RO ad landing. Supplier navigation intercepted; not a checkout/network attribution test | Verified within documented scope |
| P1 | Exact Renogy feed affiliate coverage | PR #41 recovered 15 existing mappings. On 4 November, authenticated Impact UI issued another 12 solar links (3 parents, 9 exact variants); ordinary merchant JSON independently confirmed their identities. Production at ef5e342 verified all 365 hrefs: 227 active/138 ordinary, with the other 353 hrefs preserved. No tracking endpoint requested. The remaining ordinary rows include 101 Worry-Free Purchase entries, not 101 equipment models | Twelve new solar mappings published; prioritize remaining genuine equipment |
| P1 | Search Console baseline and topic selection | 2 November gsc_select_accounts rejected for insufficient Markifact credits before platform access. No report obtained; clicks/impressions/CTR/position UNKNOWN. Do not retry until access/credits change and do not buy a subscription | Historical metered blocker; authenticated search reports now available above |
| P1 | Backup guide equipment path | Existing bottom cards showed only 3 expansion modules. Separate two documented AC stations and two standalone batteries with role explanations and same-category comparison links. Preserve calculations, images and supplier gates; RO/EN and both comparisons verified | Published PR #43 |
| P1 | Same-role comparison | Source category let D77/DC UPS mix with AC stations and expansion modules mix with separate batteries. Use one reviewed role group for table, form and tray; keep catalogue categories and supplier links unchanged | Published PR #44; RO/EN table/form and saved-tray checks passed; phone layout unverified |
| P1 | Same-role alternatives on detail pages | 31 October browser check: D77 detail still offers AC models under category alternatives. Comparison now rejects mixed roles; follow up by filtering related-model suggestions with documented roles, preserving product access | Published PR #45; five preview/live detail pages and RO/EN desktop transition verified; phone check outstanding |
| P2 | Organic distribution | Two RO/EN copy drafts prepared from existing guide. No verified connected owned social destination found; do not invent a channel or send spam | Drafts ready |
| P2 | Partner/Ukraine replies | Renogy/Waterdrop/PECRON/BLUETTI delivery, discounts, forwarding and commission remain separate. Existing partner reply watcher retained | Await new substantive replies |

## Regular execution
One enabled daily task at 09:00 Europe/Bucharest, starting 28 October 2026; weekly review on Monday inside the same task. No duplicate mail watcher. Maximum 30 minutes and 1–3 actions per run. Read current main and this log first; check active growth PR/work before writes; use expected-SHA lease. Never overwrite conflicting work or start a second conflicting release. No paid services, ads, purchases, mass generated pages or automated tracking clicks. Notify only meaningful release/result/new blocker. Schedule creation previously confirmed; bounded work and verification recorded in growth-log.


## Weekly review — 2 November 2026

Review window 26 October–1 November. Verified improvements: 15 existing exact Renogy mappings recovered on 29 October, same-role guide/comparison/detail paths published, Waterdrop Germany scope labelled, link-only prices and catalogue identities retained. Current feed baseline on 2 November: 365 SKUs, 215 tracked/150 ordinary. No measured organic traffic, network click, conversion, confirmed commission or payout increase can be established from the available data.

Next order: (1) obtain genuine existing-service analytics/Impact receipts and resolve Search Console access without new spend; (2) complete phone validation of recent changes when a working runner is available; (3) create and verify the 12 requested solar parent/variant links in authenticated Impact, retaining exact destinations. Those 12 requested records are a subset of the 150 ordinary feed rows, not an additional count. Waterdrop EU approval and issued links remain separate prerequisites. Defer new templated content and repeated role changes until evidence identifies a useful next package.

## 3 November verification note

No new actionable partner reply after the 2 November Renogy message already handled by the partner watcher. Main/production now includes PR #48 direct calculator handoff and PR #49 finder hydration readiness; preserve both. A single Chromium installation attempt in the refreshed dependency environment still returned invalid ZIP archives. Phone validation remains outstanding; do not repeat until the browser source/runner condition changes. Markifact credit and declined Impact access conditions have not changed, so neither was retried. Priorities from the 2 November weekly review remain in force. HTTP 200 alone does not establish hydrated finder behaviour or commissions.


## 6 November continuation

Resume PR #55 after the 5 November GA4 production/account acceptance checkpoint; the earlier activation-release hold is superseded. Preserve actual-ID production, privacy guards, Search Console link and all newer owner-restored photographs (50 photos; 14 still withheld). Real GA4 receipt and needed reporting definitions remain separate follow-up work.

Fresh static production feed: 365 unique SKU identities, 227 active/138 ordinary; all eight pages HTTP 200. [Exact equipment queue](renogy-equipment-link-queue-2026-11-05.md) contains 26 ordinary identities across seven merchant families, all 26 current hrefs match. Remaining 112 ordinary rows are protection/accessory/fee/promotion records, not 112 missing equipment models. Next authenticated exact-link work must preserve SKU/variant and existing gates; no bulk tracking traversal.

Partner watcher coordination: the 6 November Renogy reply refers Ukraine delivery questions to customer service and does not confirm delivery, discounts or commission. A support follow-up is already in Sent; do not duplicate it. PECRON/BLUETTI Ukraine requests were sent 5 November; no new reply found. No new Waterdrop reply found in this cycle. Direct shipping, forwarding, warranty, discounts and commission remain separately unverified for Ukraine. Renogy Romania eligibility remains closed/confirmed.


## 7 November verification checkpoint

PR #55 is merged; reuse its exact 26-SKU queue, do not recreate it. Preserve PR #58 seller navigation and the newer main. [Guide navigation evidence](equipment-guide-navigation-2026-11-07.md): 26 RO/EN equipment-class pages and 20 distinct internal guide destinations HTTP 200; no same-category action loop, EV-Mag explicitly ordinary/category-only. Static checks are not a phone/browser interaction pass or tracking receipt.

Impact currently opens its login form; no login attempted in this cycle and no fresh reporting figures obtained. Existing GA4 receipt and financial reporting priorities remain, with unknowns retained. Gmail contains no newer substantive partner reply beyond the handled Renogy referral/support follow-up. No duplicate correspondence or Ukraine delivery promise. No application change justified by this health check.


## 8 November editorial package

Existing runtime guide now distinguishes nominal battery Wh from measured AC-output Wh in RO/EN. Hypothesis: making the measurement boundary explicit prevents double-subtracting losses before equipment selection. Illustrative 800 Wh / 100 W = 8 h is not a product test or promise. Sources: existing Wiring Unlimited and the manufacturer's separate maximum-efficiency/zero-load ratings, checked 8 November. No specs, prices, compatibility, tracking or new indexed route added. Organic RO/EN copy saved as drafts; no connected owned publishing destination established. Next: retain measurement/reporting and exact-link priorities, then assess actual guide engagement when legitimate analytics data is available.


## Weekly review — 9 November 2026 (supersedes prior weekly ordering)

Review window 2–8 November; [full evidence and measurement limits](growth-weekly-review-2026-11-09.md). Delivered: twelve issued solar links, GA4 configuration/privacy acceptance, compact comparison, photo restoration, exact equipment queue, repaired equipment-guide navigation and localized runtime measurement clarification. Link coverage increased from the dated 215/150 snapshot to 227/138; this is not a traffic, conversion or revenue increase. No matching weekly analytics/finance window is available, so no trend or outbound CTR is calculated.

Next order: (1) legitimate GA4 receipt plus matched Impact action/commission/payout evidence when authorized session access is available, (2) exact issued links for the preserved 26 equipment identities/seven families, (3) only scoped pending mobile/funnel acceptance with a changed working runner condition, then evidence-led editorial work. Do not recreate the GA4 stream/Search Console link or repeat the old 12-solar request. Old blanket mobile-unavailable notes are historical: 4–5 November registers already document scoped production acceptance, without proving every later change on a phone.

Fresh targeted SEO: eight first-party endpoints HTTP 200; tested search/filter queries noindex, clean canonicals and reciprocal RO/EN alternates; sitemap has 372 unique official-origin locs without query/private/search paths and includes both runtime-guide URLs. Sitemap parse is not a 372-route crawl or Google indexing proof. No defect found, no app patch. No new substantive partner reply after 8 November, duplicate enquiry, declined login retry, credit request or new spend. Paid pilot stays deferred within this task; organic drafts remain unposted without a verified owned channel.


## 10 November scoped live acceptance

[Battery calculator journey](battery-calculator-journey-2026-11-10.md): a real desktop browser interaction recalculated 100 W × 2 h at 12 V class/80%/92%, showed 200 load Wh and 271.74 nominal Wh, populated three candidate batteries, opened their comparison, preserved all IDs on EN→RO switch, and reached the exact Core Mini 100 detail with matching variant href. Consent declined; supplier CTA not clicked. Default high-energy 24 V case showed an honest no-single-model state. No code fix needed.

Native Chromium became available, but two bounded typing attempts failed with AT-SPI provider unavailable before loading the site. This does not constitute phone acceptance or a site defect. No repeated binary installation/login/credit request. Next priorities from the weekly review remain: real receipt/financial reports, exact 26-record queue, then scoped phone checks after input/runner availability changes. No new partner reply or duplicate correspondence.

## 11 November supplier verification

The production smoke script follows the current catalog for Waterdrop, PECRON and BLUETTI and checks each model's published supplier state. The previous expected total was 22, while the current catalog contains 45 models for these providers. Waterdrop's Romania-blocked notices are checked without requiring an anchor. The 90-page RO/EN HTML check found 16 blocked Waterdrop offers, 23 ordinary PECRON URLs and six ordinary BLUETTI URLs per locale. Three desktop browser samples matched. Keep the existing reporting, exact Renogy-link and mobile priorities. See the 11 November growth log for verification limits.

## 12 November portable power station guide

The existing worked example links directly to the station finder and its three portable AC models. An exact, localized comparison opens PECRON E1000LFP, E300LFP and E500LFP together. Hypothesis: the two next steps reduce manual selection after a visitor calculates the load. RO/EN drafts are saved in [growth-social-drafts.md](growth-social-drafts.md). Evaluate guide-to-finder and comparison use when legitimate event receipt is available. The existing Impact reporting, exact Renogy-link queue and mobile priorities remain open.

## 13 November exact model search

The compact model query BLUETTI Elite100V2 returned zero on both site languages even though the spaced name returned the documented model. Exact model matching now tolerates spaces and hyphens with or without the brand. Filters still apply. Preserve the current supplier destinations and the pending report, Renogy-link and mobile priorities.

## 14 November Waterdrop regional disclosure

The Waterdrop DE promotional email of 13 November addresses Germany. Romanian and Ukrainian delivery, EU affiliate approval and attribution remain unverified by that message. The RO/EN Waterdrop page explains the current regional offer status. Verified EU approval and exact issued links remain prerequisites to activation.

## 15 November Renogy feed search

Reuse catalog search normalization in the full 365-SKU Renogy index. Shoppers can find the same charger by its exact SKU or by typing the units with spaces and the model phrase with hyphens. Hypothesis: fewer empty results from copy-pasted names and specification strings. The remaining 26-SKU link queue and reporting priorities stay open.

## Weekly review — 16 November 2026

[Review for 9–15 November](growth-weekly-review-2026-11-16.md). Seven merged PRs cover SEO evidence, desktop journey verification, supplier smoke checks, the portable-station guide, two search improvements and Waterdrop regional disclosure. Fresh static Renogy check: 365 of 365 link states and hrefs match the register (227 active, 138 ordinary). The 26 exact equipment identities still need issued links. Prioritize real event and financial reports, the exact link queue, and a focused phone test when a usable runner is available.

Renogy Support's 16 November reply moves the existing Ukraine enquiry to a product-and-postcode check. Support can assess shipment of lithium batteries via its Poland warehouse. Confirm the exact model, destination and quote before making delivery claims. Forwarding, discounts, warranty and commission remain separate open questions.


## 17 November verification checkpoint

Main `ffef5b4` and READY production `dpl_5od94i7EndZuncqAnE4iNy5DGipj` match. Eight EN Renogy feed pages still render all 365 registered identities with 227 active/138 ordinary href states and zero register mismatches; this is not evidence of Impact click receipt or commission. Waterdrop RO/EN pages retain the Romania gate with 32 blocked notices and no active supplier CTA. Gmail contains no new substantive partner reply after Renogy's existing 16 November Ukraine case. Keep the exact product/postcode prerequisite, do not duplicate correspondence, and do not publish delivery/discount/commission promises. No new analytics or financial report is available; unknowns stay UNKNOWN. Local unit/typecheck execution is currently blocked by the runner's EPERM denial for tsx IPC and alias resolution, not by a production defect. Preserve the current priorities: authorized reporting, the 26-SKU exact-link queue, then a changed-condition phone check.


## 18 November post-release checkpoint

Main `12cee3f` and READY production `dpl_42tKVWFS66bfFRGWsqvxAzSbQtYj` match. Post-release static checks found all 365 Renogy feed identities unchanged: 227 active/138 ordinary, zero href/status mismatches, and no numerical price cards. Root, robots, sitemap, RO/EN Waterdrop and comparison routes returned HTTP 200; Waterdrop remains blocked for Romania with no active supplier CTA. Gmail has no new substantive partner reply after 17 November. No new analytics or financial report is available, and no tracking clicks were generated. Keep the existing three priorities; do not create a no-op application change or repeat the blocked runner attempt without a changed condition.


## 19 November post-release checkpoint

Main `bfb26df` and READY production `dpl_4xGMZTdshF2A6N2QtrcZr3HvxHLV` match. Eight EN Renogy feed pages render all 365 registered identities with 227 active/138 ordinary states, zero normalized href/status mismatches (HTML `&amp;` is normalized to `&`), and no numerical price cards. Root, robots, sitemap, RO/EN Waterdrop and comparison routes return HTTP 200; the Romania gate remains in place with no active Waterdrop supplier CTA. Gmail has no new substantive partner reply after 18 November. No new analytics or financial report is available, and no tracking clicks were generated. Keep the existing three priorities; do not create a no-op application change or repeat the blocked runner attempt without a changed condition.


## 20 November partner campaign checkpoint

Main `db394d9` and READY production `dpl_CcLWzMkvJgtX7ecqvfoHC3z9rCPA` match. Eight EN Renogy feed pages render 365 registered identities with 227 active/138 ordinary states, zero normalized href/status mismatches and no numerical price cards. Root, robots, sitemap, RO/EN Waterdrop and comparison routes return HTTP 200; the Romania gate remains in place with no active Waterdrop supplier CTA. A new Waterdrop affiliate email (19 Nov, message `1a1f341d3cb28443`) advertises a Germany-only Black Friday campaign for 19–27 Nov with savings up to €800; region, EU programme and commission compatibility are unverified, so do not publish it or follow the campaign link. The existing Renogy Ukraine enquiry is unchanged; the separate Renogy newsletter is not an approval. No new analytics or financial report is available, and no tracking clicks were generated. Keep the existing three priorities and add campaign verification as a gated follow-up, not a site change.


## 21 November campaign checkpoint

Main `643f3b9` and READY production `dpl_EDPTtCL4gerPgqsPHcGC6hSdFHxH` match. Eight EN Renogy feed pages render 365 registered identities with 227 active/138 ordinary states, zero normalized href/status mismatches and no numerical price cards. Root, robots, sitemap, RO/EN Waterdrop and comparison routes return HTTP 200; the Romania gate remains in place with no active Waterdrop supplier CTA. New Renogy affiliate email (20 Nov, message `1a1f89d6406c2ce3`) advertises a UK\&DE campaign for 19–30 Nov with up to 52% off; market, Romania eligibility and commission compatibility are unverified, so do not publish or follow its promotion links. Waterdrop Germany campaign from 19 Nov remains gated the same way. No new analytics or financial report is available, and no tracking clicks were generated. Keep the existing three priorities; treat campaign verification as a gated follow-up, not a site change.


## 22 November 2026 — checkpoint update

- **Renogy campaign evidence:** message `1a1f89d6406c2ce3` (20 Nov) advertises a UK\\&DE Black Friday/Cyber Monday promotion, 19–30 Nov 2026, up to 52% off. Romania eligibility, allowed stores, commission compatibility, exclusions and tracking receipt are unverified; do not publish prices or follow the promotion links. Waterdrop Germany campaign remains similarly gated; no new PECRON/BLUETTI reply.
- **Verification:** main `91a7265a7c917d7f775bfeb6bbd2576e1689e3f8` matched READY production `dpl_EgsyBxr3qGJVhdiW3HoVWCMNtiZU`. Static catalogue remained 365 SKU / 227 active-tracked / 138 ordinary, all price status unavailable, 0 normalized register mismatches; core routes HTTP 200 and Waterdrop Romania gate unchanged.
- **Next:** keep the existing priorities—authorized GA4/Impact/Awin/Search Console receipts, exact 26-SKU Renogy equipment queue, then phone validation only after runner/input condition changes. No application change justified by this campaign-only evidence.


## Weekly review — 23 November 2026 (review window 16–22 November)

Delivered in the review window: static production health checkpoints, Waterdrop Germany/Romania gate preservation, and documentation of the Renogy UK\\&DE campaign email. No application, catalogue, photo, design, price, regional or affiliate mapping changes were needed. The current live register remains 365 Renogy rows with 227 active/tracked and 138 ordinary; this is source/render coverage, not network clicks or revenue.

No fresh Impact/Awin, GA4 or Search Console report is available; actions, commissions and payouts remain UNKNOWN. No new substantive PECRON/BLUETTI reply arrived, and the Renogy Ukraine enquiry remains unchanged. The canonical Romanian Waterdrop route is `/waterdrop`; the unlisted `/ro/waterdrop` path is intentionally not treated as a defect.

Next order remains: (1) authorized measurement receipts and matched network evidence, (2) exact issued links for the preserved 26 equipment identities, (3) scoped phone validation after runner/input changes. Do not repeat declined access, create tracking traffic, publish UK/DE or Germany-only discount claims for Romania, or make a no-op code change.

## 24 November 2026 — affiliate evidence checkpoint

Use the current evidence table in [the affiliate audit](affiliate-tracking-audit.md) for the next reporting check. Fresh production HTML matched all 365 registered href/status pairs and all 26 ordinary equipment destinations. The next link work requires account-issued Impact links for those exact identities. A fresh report is still needed for site event receipt, network clicks, attributed actions, confirmed commission and payout. The latest Gmail candidate was a newsletter; the Ukraine case and Waterdrop regional requirements stay as recorded. Keep the 23 November priority order.

## 25 November 2026 — inverter guide calculator link

The [inverter surge guide](https://mairelectroai.com/en/learn/inverter-surge-power) now points readers to the existing backup calculator, which exposes a per-load starting multiplier and an estimated inverter surge requirement. Hypothesis: matching the calculator to the decision described in the guide removes a wrong turn for readers sizing an inverter. The next attribution work still requires authorized reports and account-issued links for the existing 26-SKU queue.

## 26 November 2026 — backup estimate to catalog

The [backup calculator](https://mairelectroai.com/en/backup-calculator) hands off the existing energy, continuous-power and surge estimates to the catalog. The RO/EN action now describes that handoff. The results panel offers separate battery and inverter category links. Hypothesis: people can use the estimate to find the right category with one fewer navigation step. Keep this URL noindex and keep technical matching as a separately validated task.

## 27 November 2026 — solar example to solar calculator

The [Solar + battery solution](https://mairelectroai.com/en/solutions/solar-battery) sent readers to a finder application that defaulted to Apartment. The primary RO/EN action now opens the [existing solar calculator](https://mairelectroai.com/en/calculators/solar), where the same 3,000 Wh/day, 3.5 peak sun hours and 75% yield factor give 1,143 W before the reader supplies local inputs. Hypothesis: the worked example now leads directly to an editable calculation and the relevant panel category. Evaluate that path when authorized reports are available. The existing attribution and 26-SKU exact-link priorities remain open.

## 28 November 2026 — battery calculator: nominal voltage

The [RO/EN battery calculator](https://mairelectroai.com/en/calculators/battery) now screens candidates by the catalog voltage class or an exact documented nominal voltage. At 100 W for 4 hours, 80% usable depth and 90% efficiency, the 12.8 V input still produces 555.56 nominal Wh and now surfaces two documented standalone batteries with a same-role comparison. A class-only record still requires its documented class input. Hypothesis: fewer false empty results when readers copy a model's nominal rating. Monitor this path when authorized reports are available. The 26-SKU Impact link queue and separate network-report checks stay open.

## 29 November 2026 — PECRON photo request covers the complete pending set

The [PECRON catalog](https://mairelectroai.com/en/marketplace?brand=PECRON&kind=product) shows 23 models: nine with station photos and 14 with placeholders, in both languages. The owner-authorized messages sent on 28 November in the existing PECRON EU thread cover all 14 exact identities (three in the first message and 11 in the follow-up). Use the existing [model and source register](product-photo-rights-phase2-2026-11-04.md). The next step depends on written publication permission or approved assets for the exact models. The ownership and SKU-to-photo checks are particularly important for the three expansion batteries. Keep the attribution and 26-SKU exact-link priorities open.

## Weekly review — 30 November 2026 (23–29 November)

Four RO/EN changes shipped: the surge guide now links to the backup calculator, the backup estimate links to the two relevant equipment categories, the Solar + battery solution opens the solar calculator, and the battery calculator screens against an exact documented nominal voltage. See the [weekly evidence](growth-log.md#30-november-2026--weekly-review-and-route-verification). Keep the existing routes and test the latest journey on a phone-sized viewport before committing to more navigation work. The week’s results measure route and catalog behavior. Fresh traffic and commission reports remain unavailable.

1. **Attribution and exact links.** Act when authorized reporting or an issued-link session is usable. Reconcile GA4 receipt and network click/action/confirmed commission/payout separately. Use the existing [26-SKU queue](renogy-equipment-link-queue-2026-11-05.md) and preserve Romania eligibility and Waterdrop’s regional restriction.
2. **Catalog evidence.** Watch the existing PECRON thread for photo permission and exact files. Check the asset-to-model mapping before restoring any of the 14 missing photos. Review new catalog items or changed photographs from official sources when a supplier signal warrants it.
3. **Buyer journey.** Prioritize one 390 px acceptance run from calculator to comparison to exact product, with consent declined and supplier links inspected statically. Fix an observed issue before another editorial batch.

## 1 December 2026 — mobile battery path verified

Closed the outstanding 390 px battery-calculator acceptance check in Romanian and English on a local Chromium production build. The regression now follows the two matching batteries into comparison and verifies the Pro Smart model's exact seller variant on the detail page. Source: tests/e2e/battery-search-intent.spec.ts and data/renogy-reviewed-products.json. The Next.js patch and its checks are recorded in the growth log. The 26 ordinary Renogy destinations and 14 PECRON photo requests remain conditional on new partner evidence.

## 2 December 2026 — exact-link queue after the framework patch

The post-release [catalog check](growth-log.md#2-december-2026--production-affiliate-links-after-the-framework-patch) confirmed all 365 registered Renogy hrefs and disclosures on production. The 26 queued equipment destinations still use ordinary links. Resume activation when an exact account-issued link can be verified. The December Waterdrop member promotions leave the existing regional gate in place.

## 3 December 2026 — worked example and live comparison

The RO/EN battery sizing example now opens the same two documented 12.8 V batteries as the live calculation. Acceptance covers the comparison from the calculator and marine catalog at phone and desktop widths. See [the run record](growth-log.md#3-december-2026--align-the-battery-examples-comparison). The existing Impact queue and PECRON photo requests still depend on partner evidence.

## 4 December 2026 — runtime guide equipment comparison

Replaced the runtime guide's generic category fallback with two standalone batteries at the same documented nominal voltage. The regression checks that the first model matches the 1280 Wh example and the second has twice its nominal energy. See the [source and checks](growth-log.md#4-december-2026--standalone-battery-examples-in-the-runtime-guide). The 26 ordinary Renogy destinations and 14 PECRON photo requests still await partner evidence.

## 5 December 2026 — marine house-bank calculator

The marine guide now leads directly to the battery sizing tool. Its DC example gives the load, duration, voltage, discharge limit and efficiency setting needed to reproduce the calculation. See the [run record](growth-log.md#5-december-2026--marine-house-bank-calculator). The supplier and photo queues remain dependent on new evidence.

## 6 December 2026 — inverter surge comparison

The surge guide now compares two 12 V inverters with documented continuous and peak output. The comparison and model specifications include their reviewed waveform. See the [evidence](growth-log.md#6-december-2026--inverter-surge-comparison). Keep peak duration unknown until exact overload data is available. The 26 ordinary Renogy links and 14 outstanding PECRON photo requests still await partner evidence.

## 7 December 2026 — priorities after 30 November–6 December

[Weekly evidence and search regression](growth-log.md#7-december-2026--weekly-review-and-unit-search). The battery and inverter paths now have direct comparisons. The next acceptance check starts at search.

1. Escalate any lost destination immediately. When authorized reports are available, reconcile consented site events, network clicks, actions, confirmed commission and payouts independently. Keep the 26 ordinary equipment links pending exact issued URLs.
2. Check the 390 px RO/EN search journey from a unit query through model comparison and localized detail. Include the distinction between a matching peak and a continuous rating. Treat text search as discovery, not proof of load compatibility.
3. Restore the 14 outstanding PECRON photos only after matching authorized assets to models. Prioritize editorial changes using new search evidence or a reproduced buyer obstacle.

## 8 December 2026 — mobile inverter search acceptance

Closed the 390 px RO/EN check from the [weekly priorities](#7-december-2026--priorities-after-30-november6-december). Cards now distinguish peak matches from continuous power before comparison. See [test results](growth-log.md#8-december-2026--peak-power-in-inverter-search). Keep overload duration unknown until documented. The 26 link and 14 photo queues still need fresh partner evidence.

## 9 December 2026 — both catalog languages reconciled after search updates

Closed the static destination review for all 365 Renogy feed SKUs in each language. The 26 ordinary equipment links remain queued for account-issued URLs, and the 14 PECRON photos remain pending supplier evidence. Repeat the full reconciliation when mappings, locale routing or supplier-link rendering changes. See [scope and limits](growth-log.md#9-december-2026--bilingual-seller-link-reconciliation).

## 10 December 2026 — Romanian battery search

Closed the reproduced singular/plural gap for classified batteries. The supplier-only category now recognizes the same battery terms as reviewed lithium models. Keep the outstanding link and photo queues pending partner evidence.

## 11 December 2026 — complete Renogy index search

Closed the remaining battery-query gap in the complete supplier index linked from Marketplace. Exact destination and photo queues still require partner evidence. Renogy's Ukraine case is on hold until a concrete shipment enquiry supplies the requested items and postal code.

## 12 December 2026 — Romanian charger search

Closed the false empty result for 50 A chargers in supplier discovery. The same category terms now reach the full Renogy index. Keep the existing link and photo queues pending exact partner evidence.

## 13 December 2026 — clean catalog pagination

Closed propagation of unrelated URL parameters through result-page navigation. Retain the search terms, filters, sorting and locale while paging. Keep 26 supplier links and 14 photos pending partner evidence.

## 14 December 2026 — priorities after 7–13 December

1. Investigate any observed seller-destination regression first. For the repaired battery and charger searches, keep the 13 exact supplier identities as the baseline. Reconcile genuine site events and network reports separately when accessible. Activate any of the 26 queued equipment links only against an exact account-issued destination.
2. Next buyer-path check: on a 390 px viewport, follow a documented charger model from Romanian search through comparison to its detail page. Distinguish the reviewed model from a supplier variant and verify the seller href without opening it. Change the interface only for a reproduced obstacle.
3. Keep 14 PECRON photographs pending model-specific authorized assets. Revisit the Ukraine enquiry when exact products and a delivery postcode are supplied. Prioritize further editorial work from a buyer obstacle or an accessible search report.

[Weekly results and acceptance scope](growth-log.md#14-december-2026--weekly-review-of-713-december)

## 15 December 2026 — mobile charger comparison verified

Completed the 390 px Romanian charger journey from the weekly plan. Keep the regression in tests/e2e/charger-search.spec.ts for changes to discovery, comparison or seller-link rendering. The 26 pending links and 14 photos still require partner evidence.

## 16 December 2026 — search discovery on clean catalog URLs

The public battery and charger categories and three model-selection landing pages passed the RO/EN canonical and robots checks. The sitemap regression now checks every route's two language destinations. Repeat it when changing locale routing or the sitemap. See [observations and test scope](growth-log.md#16-december-2026--clean-catalog-urls-and-sitemap-language-pairs).

AquaTru requested monthly audience size and geography before reviewing the editorial proposal. The existing partner-reply automation is paused. Keep the request open until a dated, first-party audience report is available.

## 17 December 2026 — Romanian photovoltaic panel search

Closed the reproduced empty result for the 100 W photovoltaic panel query. Keep the same seven supplier identities and hrefs as the acceptance baseline when changing panel discovery. See the [case and regression](growth-log.md#17-december-2026--romanian-photovoltaic-panel-search). The existing link, photo and audience-report queues still need evidence.

## 18 December 2026 — English photovoltaic panel search

Extend the seven-SKU panel baseline to the English singular and plural photovoltaic queries. Keep exact destinations and the preview/production tracking gates in the acceptance check. [Results and source queries](growth-log.md#18-december-2026--english-photovoltaic-panel-search).

## 19 December 2026 — Romanian charge-controller discovery

Keep the seven MPPT supplier SKUs and their registered seller destinations as the baseline for Romanian controller searches. Include the category's own Romanian wording in search checks. [Case and acceptance criteria](growth-log.md#19-december-2026--romanian-charge-controller-discovery).

## 20 December 2026 — backup calculator discovery and measurement

Keep the exact RO/EN calculator names in site-search acceptance. Verify that the first content result opens the calculator in the reader's language. [Case, placement and measurement baseline](growth-log.md#20-december-2026--backup-calculator-discovery-and-measurement). Continue the affiliate comparison when a new dated export or authenticated reporting session is available.

## 21 December 2026 — priorities after the 14–20 December review

1. Investigate a reproduced broken journey or loss of attribution first. Keep the Waterdrop Germany offer blocked for Romania. Reconcile actual network actions, commissions and payouts when a new authorized report covers the requested dates.
2. Retain the seven panel SKUs, seven controller SKUs, mobile exact-charger destinations and bilingual calculator search as regression cases. This cycle addresses the next documented buyer question: which cartridge goes into a G3P600? Check the category-to-model link and the three stage/code pairs in both languages.
3. Keep remaining partner-link, photo and audience-report work queued until exact evidence arrives. New customer-facing changes should follow a reproducible gap. [Weekly evidence and G3P600 source](growth-log.md#21-december-2026--weekly-review-and-g3p600-replacement-cartridges).

## 22 December 2026 — model lookup from a cartridge label

Include all three exact G3P600 cartridge codes in bilingual site-search regression checks. Each should point to the model's compatibility section; adjacent-model codes must not acquire this association. Keep outstanding seller links, photos and performance baselines tied to new evidence. [Baseline, hypothesis and verification](growth-log.md#22-december-2026--search-by-exact-waterdrop-replacement-code).

## 22 December — Ukraine localization and buyer launch

Owner explicitly expanded promotion to Ukraine. The initial `/uk` release adds four genuine public Ukrainian routes with local ordinary product references; see [launch plan and sources](ukraine-market-launch-2026-12-22.md). Next translate the buyer-facing catalog/search/category and product comparison in scoped packages (no untranslated route labelled Ukrainian), prioritize correct domestic affiliate program and merchant region for ALLPOWERS UA and filters, and promote only actually live landing pages. Continue the independent GA4/Impact verification; no checkout/test clicks or claims of commission for unapproved local offers. Preserve current RO/EN brand and tracking gates.

## 23 December — directory attribution and Ukrainian navigation

- Recomandam.ro and WhiteWeb.org.ua are included in the RO/EN GA4 disclosure and exact-host referrer filter for new consent. Verify genuine visits and supplier departures only in an authorized report, separately from network clicks, approved commissions and payouts.
- The Ukrainian language switch, catalog links and English privacy notice need full document navigation when crossing locales. Validate both directions on a mobile viewport, including the destination language and canonical. [Evidence and release record](growth-log.md#23-december-2026--directory-attribution-and-document-language).

## Poland

Develop Polish-language buyer journeys alongside Romania and Ukraine. Start from /pl. Verify Polish merchant eligibility, exact product and account-issued tracking before affiliate activation. Prioritize relevant Polish placements and genuine Poland-specific visits, network actions, approved commissions and payouts.

## 25 December 2026

- Renogy RSP200DC-EU: the ordinary source now selects one panel. Keep the existing affiliate lookup. Revisit the opaque offer only when the publisher can read its destination in Impact. Verify orders and payouts separately.
- Before expanding analytics, review Law 219/2026, Articles I–II, against the [official publication reproduced here](https://monitorlegal.ro/wp-content/uploads/2026/11/mof-964-2026.pdf#page=6). Verify withdrawal remains directly accessible on all four locales. Review choice evidence after overwrite or deletion, minimization and retention. No conclusion about a legal deadline or a need for new identifiers.
- AquaTru editorial request: await measured audience geography before replying. Compare Carafe Regular [performance data](https://aquatruwater.eu/pages/performance-datasheet), [one-year pack](https://aquatruwater.eu/products/aquatru-carafe-1-year-filter-pack) and [two-year pack](https://aquatruwater.eu/products/aquatru-carafe-2-year-filter-pack) with the specific [Waterdrop C1SL](https://www.waterdropfilter.eu/ro-ro/products/waterdrop-remineralizare-blat-corero-sistem-c1sl) and C1RFG cartridge. Check capacity units and included elements first.

## 26 December 2026 — keyboard withdrawal on mobile

On production commit `d868f8789eeb39968534462327c422c8aaadafef` a clean Chromium context at 390 × 844 reproduced the same problem on [RO](https://mairelectroai.com/), [EN](https://mairelectroai.com/en), [UA](https://mairelectroai.com/uk) and [PL](https://mairelectroai.com/pl). Pressing Enter on the direct withdrawal button stored rejection. After the button disappeared, the active element was `body` on all four pages. Rejection survived reload. WebDriver remained enabled and external requests were intercepted.

The correction moves focus to the persistent analytics settings button when the direct withdrawal control is used. The four browser regression cases exercise Enter, focus, removal of the shortcut, persistent rejection and absence of measurement requests. The separate 14 isolated analytics mock tests passed, including blocked dispatch after withdrawal. The [release PR](https://github.com/slexusrx-max/m_air_electro_ai/pulls?q=is%3Apr+head%3Agrowth%2Fkeyboard-withdrawal-20261226) records preview, production and rollback verification.

**Measurement checkpoint.** For 19–25 versus 12–18 December 2026, the available inbox and export search yielded no new dated Electro report. No comparable Impact brand/day, Awin Electro, CJ, Tradedoubler, GA4 or final Search Console totals were available. Vercel reported Web Analytics enablement unset. Real supplier exits, network clicks, orders by status, approved commission and cash received remain unmeasured for this comparison. No new substantive reply from the four monitored partners was found. The promotion register recorded TechTools publications on 25 December. WhiteWeb's [Telegram post](https://t.me/whiteweb_ua/454) is part of its [existing listing](https://www.whiteweb.org.ua/site/m-air-electro-ai-rezervne-zhivlennia-ta-soniachni-paneli/). The final LinkRapid inbox and public search yielded no receipt or published URL. Close the scheduled follow-up with status unconfirmed.

## 27 December 2026 — Ukraine seller sources

Exact replacement kits for the two published Ecosoft systems and the ALLPOWERS Ukraine shipping policy are now mapped on the existing guides. Keep the PL/UA advertiser membership and issued destinations pending independent verification before monetization. The next Renogy check still requires read-only access to the issued offer destination.

## 28 December 2026 — weekly priority review (21–27 December)

- **P0 commercial measurement:** no new dated report, so no claim of a conversion or payment; 21–27 vs 14–20 December comparison remains unavailable. Keep historical Impact 22 clicks/0 actions for 5–18 December separate from current traffic. When authorized report access changes, obtain dates/market/brand and pending, approved, reversed, confirmed commission and actual payout separately. Awin publisher 3128269 existing payout-readiness ticket acknowledged, not resolved; no new ticket, tax/bank edit or paid service.
- **P1 single measurable buyer barrier:** baseline 0/4 correct reviewed product results for complete manufacturer codes RBT12100LFP-M-EU and RSP200DC-EU in RO/EN. Hypothesis: exact documented SKU preference produces 4/4 correct search-to-detail paths without affiliate-map changes. Verified code/variant data, implemented and locally tested; require CI, preview and production proof as recorded in the [release PR](https://github.com/slexusrx-max/m_air_electro_ai/pulls?q=is%3Apr+head%3Agrowth%2Fmanufacturer-sku-20261228). Next gate: confirm exact SKU delivery and issued affiliate destination read-only, especially opaque panel family CTA, without reopening confirmed RO eligibility. No intentional paid traffic to a route without proven commission, final delivery and order economics.
- **P1 PL/UA:** reuse the existing ALLPOWERS Awin 121776 Electro membership/terms/issued destination checks, Poland EcoFlow Tradedoubler 361331; no approval inferred from public programme descriptions. Retain ordinary links and all disclosure/privacy gates. Continue separate promotion ledger and no duplicate postings. Before any expansion of consented tracking, retain the existing legal/privacy review; do not increase identifiers or collection.
- **P2 editorial:** existing AquaTru request and Waterdrop/Aqualine candidates remain pending their documented checks, not new outreach. No additional campaigns or payment commitments.

### 2026-12-28 — Cart handoff after model selection

- Owner-requested cart follows the exact-SKU search work. Acceptance check: the same panel selected on a reviewed page and by its identical feed SKU must yield one line with two units. Preserve all merchant gates and separate markets. No prices or local checkout.
- Keep the existing commercial priority. Before any automatic cart transfer, verify a seller-supported quantity and variant mechanism and issued affiliate destination together. Do not build tracking URLs or infer commission from saved quantities. Cart routes are excluded from analytics.

### 2026-12-29 — Protect the seller handoff

- P0 — Keep RNG-175DB-H-EU paused. [Both merchant URLs returned 404](affiliate-tracking-audit.md). Target 0/5 broken paths, with 365 feed identities preserved. Restore only upon evidence of the same flexible variant, accessible RO destination and matching issued mapping. Never substitute the rigid 175 W model. Keep the single-panel RSP200DC-EU ordinary source separate from the unresolved affiliate destination.
- P0 — Renogy replied on 29 Dec. At next authorized Impact access check existing support cases first. Select program 14864 and the reporting date in the [individual click listing](https://help.impact.com/partner/what-would-you-like-to-learn-about/platform-features/reporting-for-partners/click-reports/individual-click-action-listing-report-for-partners), allow for the reporting delay and check the existing 28 Dec 12:45 UTC Core Mini control. Exclude controls where identifiable. No new click. Compare 15–21 vs 22–28 Dec by day, brand and country using the same time zone and EUR. Check the status of actions, locked commission and payment independently. No conversion diagnosis from click totals alone.
- Unsent support draft for use only after deduplication — “Could you verify click attribution and EU store conversion reporting for Renogy program 14864 for mairelectroai.com? Our 28 December 2026 12:45 UTC control reached the Core Mini EU variant. Can you confirm whether the click was received, filtered or grouped, and whether any conversion reporting issue affected this route? We have no confirmed missing order.”
- PL — [RIVER 3 Plus 48407](https://sklep.ecoflow.com.pl/product-pol-48407-Przenosna-stacja-EcoFlow-RIVER-3-Plus.html) still presents a cart button. Leave it ordinary. Publisher access, domain and issued destinations for Tradedoubler 361331 and Awin Electro 3128269 / 121776 PL–UA remain unresolved. Candidate for the existing promotion cycle only, [Polski Caravaning editorial desk](https://polskicaravaning.pl/strony/kontakt). Draft topic “Ile energii potrzebuje kamper przez noc? Jak przeliczyć waty i godziny na Wh i uwzględnić straty”. Check editorial terms first. No contact, placement or spend.

### 30 December 2026 — Extend the weekly exact-SKU check

- Core Mini 200 Ah and DCC50S Standard had 0/4 correct RO/EN paths on 6149fe9a. [Manufacturer evidence and QA](growth-log.md#2026-12-30--exact-renogy-search-through-cart). Target 4/4 correct sole results through the cart with unchanged issued URLs. Keep variant suffixes significant. Do not substitute Pro Smart, a monitor bundle or a Bluetooth bundle. Keep 175 W paused despite the new LinkPro article.
- Continue the existing Impact case check before sending anything. Separate real actions, locked commission and payment. No change to consent or affiliate activation. With authorized data compare 16–22 and 23–29 Dec by brand, source where available and market, excluding controls where identifiable.
- PL — [local RIVER 3 Plus](https://sklep.ecoflow.com.pl/product-pol-48407-Przenosna-stacja-EcoFlow-RIVER-3-Plus.html) still showed EAN 4895251627917 and a cart button. Leave it ordinary. Tradedoubler 361331 and Awin 121776 for Electro remain unverified. [CampRest](https://camprest.com/pl/o-nas) is a Polish camping editorial lead for the existing promotion team. Suggested angle “Laptop i router na kempingu — ile Wh potrzeba na cztery godziny pracy?” Check submission terms and the ledger before contact. No placement or free access assumed.
- Production acceptance for [#117](https://github.com/slexusrx-max/m_air_electro_ai/pull/117) reached 4/4 exact new paths at 390 px. Keep the full SKU and issued href assertions through the cart. Next evidence needed is real network attribution, with no additional control clicks.

### 31 December 2026 — Keep comparisons usable when a seller page disappears

- [PECRON EU destination checks](growth-log.md#2026-12-31--pecron-eu-model-pages) found two broken model pages in the home selection. Acceptance criterion — no outbound or order control for either missing page, with manual comparison, photos, ratings in Wh and W and the other order lines intact. Recheck only after a seller listing changes. Restore each model separately on evidence of the exact EU base station, socket and destination. Do not use a similarly named station, expansion battery, regional reseller or bundle as a substitute. The EU E600LFP product data also contains a UK suffix. Verify the socket and exact EU variant before any targeted promotion.
- **Attribution** — with existing authorized access, reconcile Impact 14864 and 19363 by day, country and action status for 17–23 vs 24–30 Dec in the same time zone and EUR. Retain the existing support draft pending a case check. Do not change the opaque panel link. Awin payment readiness is already recorded separately from merchant approval, payable commissions and receipt. No active Awin 73461 mapping found in the source snapshot. [ECO-WORTHY](https://ui.awin.com/merchant-profile/73461) is closed to new applications and announces closure on 1 Jan 2027. Do not substitute a US program. Check any outstanding actions before changing an existing placement.
- **UA reserve only** — [BLUETTI.energy 1434812](https://bluetti.energy/zaryadna-stantsiya-bluetti-elite-100-v2-1024wh-1800w-ua-1434812) lists Elite 100 V2 UA as available with carrier rates. Its [warranty page](https://bluetti.energy/garantiya-ta-servis) lists five years for this model. The [terms](https://bluetti.energy/umovy-uhody) do not establish the contracting seller for a particular order. Verify seller identity, service coverage, address, delivered cost and issued tracking independently. Keep 1434811 EU separate. [EU terms §3.4](https://ua.bluettipower.eu/pages/terms-of-service) omit Ukraine. No inherited Awin 95479 eligibility, application or CTA change.
- **PL** — [RIVER 3 Plus 48407](https://sklep.ecoflow.com.pl/product-pol-48407-Przenosna-stacja-EcoFlow-RIVER-3-Plus.html) still shows EAN 4895251627917 and an add button. Keep ordinary pending independent publisher, domain and tracking evidence. For the existing promotion desk, [Kampering.pl](https://kampering.pl/redakcja/) covers camper travel. Proposed pitch “Oświetlenie i laptop na postoju. Jak policzyć zużycie energii w Wh przed wyjazdem?” Check the live ledger and editorial rules before contact. No free placement assumed or submitted.

### 1 January 2027 — Correct market and exact-model discovery

- **P0** — [PECRON E600LFP](https://eu.pecron.com/products/pecron-e600lfp.js) exposes only UK-labelled variants (43646744854616 and 43646744887384). Both variant flags were false. The ordinary page returns 200, not 404; correct-market availability is unverified. Hold just this destination, retaining 614 Wh / 1200 W, image and manual comparison. Do not promote or substitute until an exact EU-socket standalone version and merchant destination are verified. Preserve the two earlier PECRON holds.
- **P1** — Document the manufacturer codes R-INVT-PUH1-101235-EU (12 V 1000 W inverter, single variant 46435546628353) and RBC20D1U-EU (20 A DC–DC charger only, variant 46435562684673); exact-code search should show one correct reviewed model in RO/EN. Keep the inverter's existing issued opaque href and the charger's ordinary exact-variant href. Do not equate either with real network attribution, infer a Bluetooth bundle or change any affiliate approvals. Prioritize the verified monetized path for new promotion, subject to actual RO checkout terms.
- **Measurement** — At next authorized read-only access compare 18–24 and 25–31 Dec 2026 (same completed dates/timezone, EUR, RO/PL/UA and relevant networks, brand-specific Impact 14864/19363). Separate website acquisition, outbound clicks, network clicks, action states, locked commission and bank receipts. No new report, no fresh baseline, and no duplicate case or test click today.
- **Renogy 400 W** — The existing promotion ledger's 31 Dec browser QA found visible buy controls; 1 Jan merchant JSON confirms exact suitcase RSP400LSC-EU and blanket RSP400SB-EU variant flags true. No additional hold or duplicate promotion. Exact checkout, actual RO delivery and network receipt remain distinct.
- **UA reserve** — [AQUADAR referral program](https://aquadar.com.ua/aquadar-partnerska-programa-ua) and [CMV3ECO listing](https://aquadar.com.ua/drinkable-water-ua/replacement-cartridges-ua/consumables-triple-filters-ua/komplekt-kartridzhiv-ecosoft-dlja-potrijnogo-filtra-cmv3eco-ua-1) are a candidate only. Individual publisher eligibility, monetary reward, attribution, actual FMV3ECOSTD UA variant, delivery, returns and payout conditions are unknown. After 4 Jan, if still suitable and absent from Gmail/ledger/existing cases, use the single authorized Ukrainian clarification email to info@aquadar.com.ua; no agreement, account, spend or CTA. Keep existing Ecosoft ordinary links. No duplicate promotion.
- **Live acceptance, 1 Jan:** [#121](https://github.com/slexusrx-max/m_air_electro_ai/pull/121#issuecomment-8275704272) reached 4/4 exact SKU searches with one correct model and 6 → 0 incorrect E600LFP links on the RO/EN details. Four public 390 px browser cases passed. Close the implementation of these two specific barriers, retain the exact-market revalidation/attribution checks above; no commission or receipt inferred.

## 2 January 2027 — Detail-to-seller clarity

- **Next measurable buyer-path hypothesis:** visible exact model labels on the existing RO/EN detail and alternative seller buttons should eliminate ambiguity between primary and alternative models without changing issued destinations. Baseline: three identical Renogy labels on each Core Mini 100 Ah detail, two on each Rover 2 20 A detail; target all 12 sampled actions distinct within their respective pages, preserving exact hrefs, disclosure and blocked-market notes. Local 390 px RO/EN regression passed. [Release acceptance](https://github.com/slexusrx-max/m_air_electro_ai/pulls?q=is%3Apr+head%3Agrowth%2Fdetail-model-labels-20270102) records actual preview and production checks; no evidence of increased clicks, orders or commission yet.
- **P0 commercial evidence remains:** fresh completed-day Impact, GA4/GSC and Awin Electro reports unavailable today; no zero inferred or sign-in repeated. Compare supplier outbound events vs network actions, confirmed earnings and bank receipt separately when authorized evidence becomes available. Preserve PL/UA ordinary URLs and DE Waterdrop gate until exact-market tracking proof.
- **Promotion deduplication:** 1 Jan register had no new publication/confirmed moderation; the single 2 Jan Energy Community Platform [resource submission](https://energycommunityplatform.eu/resource-submission/) for the EN battery calculator was rejected by Turnstile, no public listing. Recorded in central ledger; do not duplicate or bypass. Prioritize existing suitable buyer-relevant placements with measured outcomes, not more generic directories or paid links.
