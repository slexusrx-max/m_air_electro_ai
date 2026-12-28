import { AddToCart } from "@/components/cart/controls";
import { PolishHeader } from "@/components/cart/polish-header";
import { polishProduct } from "@/lib/cart/regions";
import { PRKatalogLink } from "@/components/prkatalog-link";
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
    <PolishHeader />
    <main className="uk-main" id="main-content" tabIndex={-1}>
      <section className="uk-hero"><h1>{title}</h1><p>Chcesz zasilić router i laptop podczas przerwy w dostawie prądu? Najpierw policz, ile energii potrzebujesz. Potem sprawdź, czy stacja ma odpowiednie wyjścia i moc.</p></section>
      <section className="content-panel"><h2>Ile energii potrzeba na cztery godziny?</h2>
        <p>Jeśli router pobiera średnio 10 W, a laptop 40 W, razem zużywają 50 W. Przez cztery godziny potrzebują 200 Wh. Przy przykładowej sprawności 85% stacja musi oddać z akumulatora około 235 Wh. Rzeczywisty czas zależy także od poboru własnego stacji.</p>
        <p>Podstaw średni pobór swoich urządzeń. Moc podana na zasilaczu laptopa może być wyższa od poboru podczas zwykłej pracy.</p>
      </section>
      <section className="content-panel"><h2>EcoFlow RIVER 3 Plus</h2>
        <p>Ten model ma akumulator 286 Wh i moc wyjściową AC 600 W. Pojemność przekracza wynik powyższego przykładu. Przed zakupem sprawdź, które urządzenia podłączysz przez USB-C, a które wymagają gniazda AC.</p>
        <AddToCart id={polishProduct.id} locale="pl" />
        <div className="uk-actions"><a className="button-primary" href={polishProduct.href} rel="noopener noreferrer">Sprawdź RIVER 3 Plus w polskim sklepie</a></div>
        <p>To zwykły link do sprzedawcy. M Air Electro AI nie pobiera prowizji z tego odnośnika. Warunki dostawy, zwrotu i gwarancji sprawdzisz w sklepie.</p>
      </section>
    </main>
    <footer className="uk-footer flex flex-wrap items-center justify-between gap-4">
      <a href="/en/privacy" hrefLang="en">Polityka prywatności (EN)</a>
      <PRKatalogLink locale="pl" />
    </footer>
  </div>;
}
