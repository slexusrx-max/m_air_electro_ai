import { PRKatalogLink } from "@/components/prkatalog-link";
import { BrandMark } from "@/components/brand-artwork";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";
import "../uk/uk.css";

const title = "Jak dobrać stację zasilania do domu w Polsce";
export const metadata = {
  ...buildMetadata({ locale: "pl", path: "/pl", title, description: "Oblicz zużycie energii routera i laptopa, sprawdź moc stacji i porównaj wynik z parametrami modelu w polskim sklepie." }),
  alternates: { canonical: absoluteUrl("/pl"), languages: {
    ro: absoluteUrl("/"), en: absoluteUrl("/en"), uk: absoluteUrl("/uk"), pl: absoluteUrl("/pl"), "x-default": absoluteUrl("/"),
  } },
};

export default function PolishHome() {
  return <div className="platform-root uk-platform">
    <a className="skip-link" href="#main-content">Przejdź do treści</a>
    <header className="commerce-header"><div className="uk-header-inner">
      <span className="brand-name"><BrandMark/><span>M Air <small>Electro AI</small></span></span>
      <nav className="language-control" aria-label="Wybór języka">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Switch the document language on navigation. */}
        <a href="/" hrefLang="ro" lang="ro">RO</a>
        <a href="/en" hrefLang="en" lang="en">EN</a>
        <a href="/uk" hrefLang="uk" lang="uk">UA</a>
        <a href="/pl" hrefLang="pl" lang="pl" aria-current="page">PL</a>
      </nav>
    </div></header>
    <main className="uk-main" id="main-content" tabIndex={-1}>
      <section className="uk-hero"><h1>{title}</h1><p>Chcesz zasilić router i laptop podczas przerwy w dostawie prądu? Najpierw policz, ile energii potrzebujesz. Potem sprawdź, czy stacja ma odpowiednie wyjścia i moc.</p></section>
      <section className="content-panel"><h2>Ile energii potrzeba na cztery godziny?</h2>
        <p>Jeśli router pobiera średnio 10 W, a laptop 40 W, razem zużywają 50 W. Przez cztery godziny potrzebują 200 Wh. Przy przykładowej sprawności 85% stacja musi oddać z akumulatora około 235 Wh. Rzeczywisty czas zależy także od poboru własnego stacji.</p>
        <p>Podstaw średni pobór swoich urządzeń. Moc podana na zasilaczu laptopa może być wyższa od poboru podczas zwykłej pracy.</p>
      </section>
      <section className="content-panel"><h2>EcoFlow RIVER 3 Plus</h2>
        <p>Ten model ma akumulator 286 Wh i moc wyjściową AC 600 W. Pojemność przekracza wynik powyższego przykładu. Przed zakupem sprawdź, które urządzenia podłączysz przez USB-C, a które wymagają gniazda AC.</p>
        <div className="uk-actions"><a className="button-primary" href="https://sklep.ecoflow.com.pl/product-pol-48407-Przenosna-stacja-EcoFlow-RIVER-3-Plus.html" rel="noopener noreferrer">Sprawdź RIVER 3 Plus w polskim sklepie</a></div>
        <p>To zwykły link do sprzedawcy. M Air Electro AI nie pobiera prowizji z tego odnośnika. Warunki dostawy, zwrotu i gwarancji sprawdzisz w sklepie.</p>
      </section>
    </main>
    <footer className="uk-footer flex flex-wrap items-center justify-between gap-4">
      <a href="/en/privacy" hrefLang="en">Polityka prywatności (EN)</a>
      <PRKatalogLink locale="pl" />
    </footer>
  </div>;
}
