import { PolishHeader } from "@/components/cart/polish-header";
import { RegionalCart } from "@/components/cart/regional-cart";
import { labels } from "@/lib/cart/labels";
import { buildMetadata } from "@/lib/metadata";
import "../../uk/uk.css";

export const metadata = {
  ...buildMetadata({ locale: "pl", path: "/pl/cart", title: labels.pl.title, description: labels.pl.intro }),
  robots: { index: false, follow: false },
};

export default function Page() {
  return <div className="platform-root uk-platform">
    <a className="skip-link" href="#main-content">Przejdź do treści</a>
    <PolishHeader />
    <main className="uk-main" id="main-content" tabIndex={-1}>
      <p className="uk-notice">Link do sklepu jest zwykłym linkiem. Nie pobieramy prowizji.</p>
      <RegionalCart locale="pl" />
    </main>
    <footer className="uk-footer"><a href="/en/privacy" hrefLang="en">Polityka prywatności (EN)</a></footer>
  </div>;
}
