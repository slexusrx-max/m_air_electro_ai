# Ukraine market — first Ukrainian public package, 22 December 2026

Owner asked for Ukrainian-language website and promotion in Ukraine, alongside Romania/EU. Do not claim full site translation: these four public pages are fully written in Ukrainian; existing RO/EN marketplace, account, legal and detail pages remain unchanged and translations will proceed in scoped packages.

- `/uk`: Ukrainian market home and three choices.
- `/uk/marketplace/solar`: standalone solar panels and buyer checks; examples ALLPOWERS SP012 100 W and SP037 400 W.
- `/uk/marketplace/water`: exact Ecosoft FMV3ECOSTD and MO650MECOSTD examples plus replacement cartridges and water safety limits.
- `/uk/calculators/battery`: live localized capacity calculation reusing the existing formula; 100 W for 6 h, 90% inverter efficiency and 80% usable fraction = 600 Wh at load, 833.3 Wh nominal before reserve.

Source review 22 December (manufacturer pages, not affiliate clicks or purchases):
- https://allpowersukraine.com/products/sp012-solar-panel and https://allpowersukraine.com/products/sp037-solar-panel ; general shipping policy https://allpowersukraine.com/policies/shipping-policy does not independently confirm final delivery to all Ukrainian addresses; no promises about stock, price or exact delivery. Ordinary exact links.
- https://ecosoft.ua/ua/troynoy-filtr-ecosoft-standard/ and https://ecosoft.ua/ua/product/1222/ ; https://ecosoft.ua/ua/raskhodnye-materialy-drink/ and https://ecosoft.ua/ua/delivery/ ; no water safety or exact checkout claims. Ordinary exact links.
- Potential monetization: https://www.admitad.com/store/offers/allpowers-ua/ and https://allpowersukraine.com/pages/affiliate-program show an available programme, not acceptance by M Air Electro AI, issued tracking links or payout. Ecosoft https://ecosoft.ua/ua/kak-stat-partnerom/ advertises business/dealer pathways, not proof of a publisher affiliate offer. Request appropriate publisher terms and confirm exact product coverage and delivery before activating tracking, no contracts or expenses or duplicate partner requests; no personal details to third parties. Separately distinguish direct UA shipment, forwarding, checkout, approval and commission.
- https://greenpowertalk.tech/ has a commercial buying/selling area; independent directory link permission not yet verified. Do not post as merchant or installer. No unsolicited messages. UA social copy after real publication; use only relevant permitted channels.

**Short ads for UA, after checked publication and only allowed placements:**
- Reserve power: «Світло вимкнули на 6 годин? Розрахуйте, яка батарея потрібна вашим приладам, та оберіть підходящу модель. https://mairelectroai.com/uk/calculators/battery»
- Solar: «Не переплачуйте за зайві вати: порівняйте сонячні панелі за потужністю, розмірами та сумісністю. Оберіть модель і перевірте пропозицію продавця: https://mairelectroai.com/uk/marketplace/solar»
- Water: «Обираєте фільтр для води? Перевірте модель, змінні картриджі й витрати на обслуговування перед покупкою. https://mairelectroai.com/uk/marketplace/water»
Disclose affiliation; no guarantee of buying or commission; no manipulation via crisis claims, no stock/price promises.

**Implementation and checks:** direct route handling only on exact translated paths; RO/EN unaffected, no UK routing cookie for untranslated journeys. Canonicals/sitemap for four new routes and reciprocal home alternates; consent UI translation and UK analytics page locale without changing the consent policy, affiliate gates or existing source allowlist. All 227 pre-existing unit tests plus three new targeted unit tests passed (node --import tsx --test); typecheck, focused lint, i18n and production build passed. Local automated browser tests unavailable on this runner: installed Chromium wrapper lacks runtime, Playwright download rejected HTTP 403. The preview and production still require direct browser/mobile verification before any claim of release. Rollback by reverting this scoped PR, not the previous deployment's unrelated changes.
