import { pausedDestination } from "@/lib/affiliate/paused-destination";
import { ProductButton } from "@/components/cart/product-button";
import { g3p600Cartridges } from "@/lib/marketplace/g3p600-cartridges";
import { EditorialRecord } from "@/components/editorial-record";
import { AnalyticsEvent } from "@/components/analytics-event";
import Link from "@/components/localized-link";
import { specificationLabel, specificationValue } from "@/lib/marketplace/specifications";
import { notFound, permanentRedirect } from "next/navigation";
import { PlatformShell } from "@/components/platform-shell";
import { AffiliateDisclosure } from "@/components/marketplace/affiliate-disclosure";
import {
  Breadcrumbs,
  Intro,
  Faq,
  LinkGrid,
} from "@/components/marketplace/shared";
import { CompareControl } from "@/components/marketplace/compare-control";
import { ProductVisual } from "@/components/marketplace/product-visual";
import { productAlternatives } from "@/lib/marketplace/product-alternatives";
import { ProductPageStructuredData } from "@/components/marketplace/structured-data";
import { ProductCard } from "@/components/marketplace/product-card";
import { BatteryRuntimeExample } from "@/components/marketplace/battery-runtime-example";
import { catalog, productBySlug } from "@/lib/affiliate/catalog";
import { categoryByPath, local } from "@/lib/marketplace/content";
import { guides } from "@/lib/marketplace/guides";
import { SupplierPrice } from "@/components/marketplace/supplier-link";
import { EquipmentGuideActions } from "@/components/marketplace/equipment-guide-actions";
import { buildMetadata } from "@/lib/metadata";
import { getRequestDictionary, getRequestLocale } from "@/lib/i18n/request";
import { legacyProducts as oldProducts } from "@/lib/marketplace/legacy";
import { localizedPath } from "@/lib/i18n/routing";
import { productAnalyticsContext } from "@/lib/marketplace/product-analytics";
const launchProduct = "renogy-shadowflux-200w-2pack";
const launchDescription = "Explore the Renogy ShadowFlux kit with two 200 W panels and Z brackets. Check per-panel specifications, pricing and delivery at Renogy EU.";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const slug = (await params).slug;
  if (oldProducts[slug])
    permanentRedirect(localizedPath(`/marketplace/products/${oldProducts[slug]}`, await getRequestLocale()));
  const p = productBySlug(slug);
  if (!p) notFound();
  const locale = await getRequestLocale();
  const launchPage = locale === "en" && slug === launchProduct;
  return buildMetadata({
    locale,
    title: launchPage ? "Renogy ShadowFlux 2 × 200 W" : local(p.title, locale),
    description: launchPage ? launchDescription : p.kind === "product" ? `${local(p.title, locale)}. ${local(p.summary, locale)}` : local(p.summary, locale),
    path: `/marketplace/products/${p.slug}`,
  });
}
export default async function Page({ params }: Props) {
  const slug = (await params).slug;
  if (oldProducts[slug])
    permanentRedirect(localizedPath(`/marketplace/products/${oldProducts[slug]}`, await getRequestLocale()));
  const p = productBySlug(slug);
  if (!p) notFound();
  const locale = await getRequestLocale();
  const ro = locale === "ro";
  const t = await getRequestDictionary();
  const paused = pausedDestination(p.productUrl);
  const c = categoryByPath(p.paths[0])!;
  return (
    <PlatformShell>
      <main className="commerce-page product-storefront">
        <AnalyticsEvent name="product_view" eventKey={p.id} properties={{ product: p.id, ...productAnalyticsContext(p), language: ro ? "ro" : "en" }} />
        {p.kind === "product" && <ProductPageStructuredData product={p} description={locale === "en" && slug === launchProduct ? launchDescription : undefined} />}
        <Breadcrumbs
          items={[
            { name: "Marketplace", path: "/marketplace" },
            { name: local(c.title, locale), path: `/marketplace/${c.path}` },
            {
              name: local(p.title, locale),
              path: `/marketplace/products/${p.slug}`,
            },
          ]}
        />
        <div className="product-detail">
          <div className="product-illustration">
            <ProductVisual product={p} ro={ro} />
            {p.kind === "equipment-class" && <p className="small-copy">
              {ro
                ? "Imagine ilustrativă a categoriei; aspectul modelului real poate diferi."
                : "Illustrative category image; the actual model’s appearance may differ."}
            </p>}
          </div>
          <article>
            {(p.provider === "renogy" || p.provider === "waterdrop-eu") && <Link className="text-link" href={p.provider === "renogy" ? "/renogy" : "/waterdrop"}>{ro ? "Vezi vitrina" : "Explore storefront"}: {p.brand} →</Link>}
            <Intro
              eyebrow={
                p.kind === "product"
                  ? p.brand
                  : ro
                    ? "Ghid de alegere · fără model selectat"
                    : "Buying guide · no model selected"
              }
              title={local(p.title, locale)}
              description={local(p.summary, locale)}
            />
            {p.kind === "equipment-class" ? <EquipmentGuideActions product={p} ro={ro} /> : <>
              <ProductButton product={p} ro={ro} />
              <SupplierPrice product={p} ro={ro} prominent modelLabel={local(p.title, locale)} />
              {paused?.provider === "pecron-eu" ? <a className="text-link" href="#alternatives">
                {ro ? "Vezi alte stații portabile" : "Browse other portable power stations"} →
              </a> : paused ? <Link className="text-link" href="/marketplace/solar/panels">
                {ro ? "Vezi alte panouri solare" : "Browse other solar panels"} →
              </Link> : <p className="small-copy">
                {ro
                  ? "Prețul, stocul, livrarea în România și garanția se confirmă la furnizor."
                  : "Confirm price, availability, Romania delivery and warranty with the supplier."}
              </p>}
            </>}
            {p.kind === "product" && <p className="small-copy">
              {ro ? "Verificare sursă (asistată AI)" : "Source check (AI-assisted)"}: {p.lastUpdated} · EU
            </p>}
            <EditorialRecord path={`/marketplace/products/${slug}`} title={local(p.title, locale)} ro={ro} sources={p.sourceUrls} schema={p.kind !== "product"} />
            <div className="product-key-specs">{Object.entries(p.technicalSpecs).filter(([key]) => key !== "Feed SKU").slice(0, 3).map(([key, value]) => <div key={key}><span>{specificationLabel(key, ro)}</span><strong>{specificationValue(value, ro)}</strong></div>)}</div>
            <a className="text-link" href="#specifications">{ro ? "Toate caracteristicile" : "All specifications"} ↓</a>
            <CompareControl id={p.id} ro={ro} />
          </article>
        </div>
        <section className="content-panel" id="specifications">
          <h2>{ro ? "Caracteristici și descriere" : "Specifications and description"}</h2>
            <dl className="spec-grid">
              {Object.entries(p.technicalSpecs).map(([k, v]) => (
                <div key={k}>
                  <dt>{specificationLabel(k, ro)}</dt>
                  <dd>{specificationValue(v, ro)}</dd>
                </div>
              ))}
            </dl>
        </section>
        <BatteryRuntimeExample product={p} ro={ro} />
        <div className="two-columns">
          <section className="content-panel">
            <h2>{ro ? "Potrivit de evaluat pentru" : "Best considered for"}</h2>
            <p>{local(p.bestFor, locale)}</p>
          </section>
          <section className="content-panel">
            <h2>
              {ro
                ? "Limite și utilizări nepotrivite"
                : "Limitations and unsuitable uses"}
            </h2>
            <p>{local(p.limitations, locale)}</p>
          </section>
        </div>
        <section className="content-panel">
          <h2>
            {ro
              ? "Compatibilitate și componente asociate"
              : "Compatibility and related components"}
          </h2>
          <p>{local(p.compatibility, locale)}</p>
          <p>{local(c.checks, locale)}</p>
          {p.id === "waterdrop-g3p600" && (
            <section id="replacement-cartridges" aria-labelledby="cartridge-heading">
              <h3 id="cartridge-heading">
                {ro ? "Cartușe de schimb pentru Waterdrop G3P600" : "Replacement cartridges for Waterdrop G3P600"}
              </h3>
              <p>{ro
                ? "Verifică dacă pe eticheta sistemului scrie G3P600, apoi potrivește marcajul de pe cartuș cu codul piesei."
                : "Check that the system label reads G3P600, then match the marking on the cartridge to its part number."}</p>
              <dl className="spec-grid">
                {g3p600Cartridges.map(({ stage, code }) => (
                  <div key={stage}><dt>{stage}</dt><dd>{code}</dd></div>
                ))}
              </dl>
              <p><a href="https://www.waterdropfilter.eu/en-ro/products/reverse-osmosis-water-filtration-system-g3p600">
                {ro ? "Documentația Waterdrop pentru România (link neafiliat)" : "Waterdrop documentation for Romania (non-affiliate link)"}
              </a></p>
            </section>
          )}
          <div className="action-row">
            {p.category !== "water" && <Link href={c.calculator}>
              {ro ? "Verifică prin calcul" : "Check with calculator"} →
            </Link>}
            {p.category === "water" ? <><Link href="/marketplace/water#finder">{ro ? "Alege sistemul de apă" : "Find your water system"}</Link><Link href="/marketplace/water/countertop">{ro ? "Sisteme pe blat" : "Countertop systems"}</Link></> : <><Link href={`/solutions/${c.solution}`}>{ro ? "Soluție de sistem" : "System solution"}</Link><Link href="/marketplace/electrical-components">{ro ? "Cabluri și protecție" : "Wiring & protection"}</Link></>}
          </div>
        </section>
        <h2 id="alternatives">
          {ro
            ? "Alternative cu același rol"
            : "Alternatives with the same role"}
        </h2>
        <p>{ro ? "Același rol nu confirmă compatibilitatea. Verifică cerințele echipamentului și manualul modelului exact." : "The same role does not confirm compatibility. Check your equipment requirements and the exact model manual."}</p>
        <div className="product-grid">
          {productAlternatives(p, catalog)
            .map((n) => (
              <ProductCard key={n.id} product={n} dictionary={t} identifySupplierModel />
            ))}
        </div>
        <h2>{ro ? "Ghiduri asociate" : "Related guides"}</h2>
        <LinkGrid
          locale={locale}
          items={guides
            .filter((g) => g.category === c.path || g.slug === c.guide)
            .slice(0, 3)
            .map((g) => ({ href: `/learn/${g.slug}`, title: g.title }))}
        />
        <section className="content-panel">
          <h2>{ro ? "Surse și verificare" : "Sources and review"}</h2>
          {paused?.provider === "pecron-eu" ? <p>{ro
            ? `Specificațiile provin din fișa PECRON EU pentru stația ${paused.model}. Verifică modelul exact în manual înainte de a alege accesorii.`
            : `The specifications come from the PECRON EU listing for the ${paused.model} station. Check the exact model in the manual before choosing accessories.`}</p> : paused ? <p>{ro
            ? "Datele din catalog provin din fișa Renogy EU pentru RNG-175DB-H-EU. Folosește codul complet pentru a verifica modelul. Panoul rigid de 175 W este diferit."
            : "The catalog record is based on the Renogy EU listing for RNG-175DB-H-EU. Check the full model code. The rigid 175 W panel is a different product."}</p> : p.sourceUrls.length ? (
            p.sourceUrls.map((url) => (
              <p key={url}>
                <a href={url} target="_blank" rel="noreferrer">
                  {p.merchant} ·{" "}
                  {ro ? "pagina oficială a modelului" : "official model page"}{" "}
                  ↗
                </a>
              </p>
            ))
          ) : (
            <p>
              {ro
                ? "Această înregistrare descrie un rol tehnic. Nu atribuim specificații unui produs neidentificat. Vezi ghidurile asociate pentru metoda de selecție."
                : "This record describes an equipment role. We do not attribute specifications to an unidentified product. See related guides for the selection method."}
            </p>
          )}
          <p>
            {ro
              ? "Datele lipsă necesită confirmare în manualul exact. Rezumatul este redactat independent; nu reprezintă aprobarea furnizorului."
              : "Missing data requires confirmation in the exact manual. The summary is independently written and does not represent supplier endorsement."}
          </p>
        </section>
        <Faq
          ro={ro}
          question={
            ro
              ? "Este compatibil automat cu sistemul meu?"
              : "Is it automatically compatible with my system?"
          }
          answer={local(p.compatibility, locale)}
        />
        <AffiliateDisclosure dictionary={t} />
        {locale === "en" && slug === launchProduct && (
          <div className="flex justify-center py-3">
            <a
              href="https://launchpigeon.com/p/m-air-electro-ai?ref=badge"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-sky-800/25 bg-sky-50 px-4 text-sm font-semibold text-sky-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              M Air Electro AI on LaunchPigeon <span aria-hidden="true">↗</span>
            </a>
          </div>
        )}
      </main>
    </PlatformShell>
  );
}
