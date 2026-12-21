import Link from "@/components/localized-link";
import Image from "next/image";
import { PlatformShell } from "@/components/platform-shell";
import { Breadcrumbs, Faq } from "./shared";
import { local, type Category } from "@/lib/marketplace/content";
import type { Locale } from "@/lib/i18n/types";
import { waterCategories } from "@/lib/marketplace/water";
import { waterSuppliers } from "@/lib/affiliate/providers/water";
import { catalog } from "@/lib/affiliate/catalog";
import { WaterDiscovery } from "./water-discovery";
import { ProductCard } from "./product-card";
import { getDictionary } from "@/lib/i18n/dictionaries";
import styles from "./water.module.css";


export function WaterPage({ category, locale }: { category: Category; locale: Locale }) {
  const ro = locale === "ro";
  const hub = category.path === "water";
  const products = catalog.filter(p => p.kind === "product" && p.category === "water" && p.paths.includes(category.path));
  return <PlatformShell><main className={`commerce-page ${styles.water}`}>
    <Breadcrumbs items={[{ name: "Marketplace", path: "/marketplace" }, { name: ro ? "Apă și reziliență" : "Water & Resilience", path: "/marketplace/water" }, ...(!hub ? [{ name: local(category.title, locale), path: `/marketplace/${category.path}` }] : [])]} />
    <header className={`water-hero ${!hub ? styles.categoryHero : ""} ${hub ? "water-hero-with-art" : ""}`}>
      <div className="water-hero-copy"><p className="water-kicker">M AIR ELECTRO AI / {ro ? "APĂ ȘI REZILIENȚĂ" : "WATER & RESILIENCE"}</p>
        <h1>{hub ? (ro ? <>Apă pură.<br /><span>Un viitor mai luminos.</span></> : <>Pure Water.<br /><span>Brighter Tomorrow.</span></>) : local(category.title, locale)}</h1>
        <p>{hub ? (ro ? "Soluții de apă de încredere pentru o viață mai sigură, mai sănătoasă și mai independentă — acasă, în călătorie și off-grid." : "Reliable water solutions for a safer, healthier and more independent life — at home, on the go and off-grid.") : local(category.summary, locale)}</p>
        <div className="water-actions">{hub && <a className="water-button" href="#water-categories">{ro ? "Explorează soluțiile de apă" : "Explore Water Solutions"} ↗</a>}<Link className="water-secondary" href={hub ? "#finder" : "/marketplace/water#finder"}>{ro ? "Găsește sistemul tău de apă" : "Find Your Water System"} →</Link>{products.length > 0 && <Link className="water-secondary" href="/waterdrop">{ro ? "Modele Waterdrop" : "Waterdrop models"} →</Link>}</div>
      </div>
      {hub && <figure className="water-hero-art"><Image src="/water/crystal-hero-v2.png" alt={ro ? "M Air Electro AI — cristal strălucitor cu munți în interior, deasupra apei turcoaz. Pure Water. Brighter Tomorrow." : "M Air Electro AI — sparkling crystal with mountains inside, above turquoise water. Pure Water. Brighter Tomorrow."} width={1536} height={1024} sizes="(max-width: 900px) 90vw, 55vw" preload /></figure>}
    </header>
    {!hub && <section className="water-section"><p className="water-kicker">{ro ? "ÎNAINTE DE A ALEGE" : "BEFORE YOU CHOOSE"}</p><h2>{ro ? "Criterii pentru sistemul tău" : "Your system checklist"}</h2><p>{local(category.checks, locale)}</p><p>{ro ? "Specificațiile unui model nu confirmă automat reducerea contaminanților. Nu presupunem prețuri, disponibilitate sau certificări." : "Model specifications do not automatically establish contaminant reduction. Prices, availability and certifications are not assumed."}</p><Link href="/learn/choosing-water-system">{ro ? "Citește ghidul de alegere" : "Read the selection guide"} →</Link></section>}
    {category.path === "water/replacement-filters" && (
      <p><Link href="/marketplace/products/waterdrop-g3p600#replacement-cartridges">
        {ro ? "Vezi codurile cartușelor CF, CB și RO pentru Waterdrop G3P600" : "Find the CF, CB and RO cartridge codes for Waterdrop G3P600"}
      </Link></p>
    )}
    {!hub && <Link className="water-back-link" href="/marketplace/water">← {ro ? "Toate soluțiile de apă" : "All water solutions"}</Link>}
    {products.length > 0 && <section className="water-section" aria-labelledby="water-models">
      <h2 id="water-models">{ro ? `Modele documentate (${products.length})` : `Documented models (${products.length})`}</h2>
      <p>{ro ? "Specificații declarate de producător, nu teste proprii sau certificări independente. Verifică modelul exact, condițiile de utilizare și filtrele de schimb înainte de cumpărare." : "Manufacturer-stated specifications, not hands-on tests or independent certifications. Check the exact model, operating conditions and replacement filters before purchase."}</p>
      <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} dictionary={getDictionary(locale)} />)}</div>
    </section>}
    {hub && <section id="water-categories" className="water-section">
      <div className="water-section-heading"><div><p className="water-kicker">{ro ? "ACASĂ / ÎN CĂLĂTORIE / OFF-GRID" : "HOME / ON THE GO / OFF-GRID"}</p><h2>{ro ? "Apa potrivită vieții tale" : "Water for the way you live"}</h2></div><p>{ro ? "Explorează după utilizare și instalare. Verifică performanța separat, pentru fiecare model." : "Explore by use and installation. Verify performance separately for each model."}</p></div>
      <div className="water-category-grid">{waterCategories.map((c) => <Link key={c.slug} href={`/marketplace/water/${c.slug}`} aria-current={category.path === `water/${c.slug}` ? "page" : undefined}><h3>{local(c.title, locale)} <span aria-hidden="true">↗</span></h3><p>{local(c.summary, locale)}</p><p>{catalog.filter(p => p.kind === "product" && p.category === "water" && p.paths.includes(`water/${c.slug}`)).length > 0 ? (ro ? "Modele în catalog" : "Models in catalog") : (ro ? "Ghid de planificare · fără produse listate" : "Planning guide · no listed products")}</p></Link>)}</div>
    </section>}
    {!hub && products.length === 0 && <section className="water-section water-empty-state" aria-live="polite">
      <p className="water-kicker">{ro ? "LISTĂRI ÎN CURS DE DOCUMENTARE" : "LISTINGS BEING DOCUMENTED"}</p>
      <h2>{ro ? "Încă nu avem modele verificate în această categorie" : "No verified models are listed in this category yet"}</h2>
      <p>{ro ? "Nu vom completa pagina cu produse sau afirmații de performanță neverificate. Folosește ghidul de alegere pentru a stabili cerințele înainte de alegerea echipamentului." : "We will not fill this page with unverified products or performance claims. Use the selection guide to establish requirements before choosing equipment."}</p>
      <div className="water-actions"><Link href="/learn/choosing-water-system">{ro ? "Ghid de alegere" : "Selection guide"} →</Link></div>
    </section>}
    {hub && <WaterDiscovery ro={ro} products={products} />}
    {hub && <><section className="water-section water-proof"><p className="water-kicker">{ro ? "MODELUL EXACT. DOVADA EXACTĂ." : "EXACT MODEL. EXACT EVIDENCE."}</p><h2>{ro ? "O alegere informată începe cu documentația" : "An informed choice starts with documentation"}</h2><p>{ro ? "Caută substanța testată, cartușul, capacitatea și condițiile de test. O certificare nu acoperă automat toți contaminanții. Livrarea în România și disponibilitatea filtrelor de schimb se confirmă la furnizor." : "Look for the tested substance, cartridge, capacity and test conditions. A certification does not automatically cover every contaminant. Confirm Romanian delivery and replacement-filter availability with the supplier."}</p><div className="water-actions"><Link href="/learn/choosing-water-system">{ro ? "Ghid de alegere" : "Selection guide"} →</Link><a href="https://info.nsf.org/Certified/DWTU/">{ro ? "Verifică registrul NSF" : "Check the NSF registry"} ↗</a><Link href="/solutions/off-grid-cabin">{ro ? "Planifică energia off-grid" : "Plan off-grid energy"} →</Link></div></section>
    <section className="water-section"><p className="water-kicker">{ro ? "SURSE OFICIALE / EUROPA" : "OFFICIAL SOURCES / EUROPE"}</p><h2>{ro ? "Explorează furnizorii" : "Explore suppliers"}</h2><p>{ro ? "Programul Waterdrop DE acoperă Germania; ofertele afiliate rămân blocate pentru România. Poți consulta modelele și sursele oficiale fără a presupune livrarea sau comisionul. Celelalte linkuri către furnizori sunt obișnuite, fără urmărire afiliată; prețul și condițiile se confirmă direct la furnizor." : "The Waterdrop DE programme covers Germany; affiliate offers remain blocked for Romania. You can review models and official sources without assuming delivery or commission. Other supplier links are ordinary, without affiliate tracking; confirm price and terms directly with the supplier."}</p><div className="water-suppliers">{waterSuppliers.filter(s => s.phase === "initial").map(s => s.id === "waterdrop-eu" ? <Link key={s.id} href="/waterdrop">{s.name}<span aria-hidden="true">↗</span></Link> : <a key={s.id} href={s.url!}>{s.name}<span aria-hidden="true">↗</span></a>)}</div><p className="water-small">{ro ? "În evaluare pentru viitor, fără listări active:" : "For future evaluation, with no active listings:"} ZeroWater Europe · Pure Filters · Katadyn</p></section></>}
    <Faq ro={ro} question={ro ? "Un filtru reduce automat toți contaminanții?" : "Does a filter automatically reduce every contaminant?"} answer={ro ? "Nu. Contează modelul exact, cartușul și substanțele din documentația oficială și din certificarea sau testul independent disponibil. Capacitatea nedocumentată rămâne necunoscută." : "No. The exact model, cartridge and substances covered by the official documentation and available independent certification or test matter. Undocumented capability remains unknown."} />
  </main></PlatformShell>;
}

