import { BrandMark } from "@/components/brand-artwork";
import { CartLink } from "./controls";

export function PolishHeader() {
  return (
    <header className="commerce-header"><div className="uk-header-inner">
      <span className="brand-name"><BrandMark/><span>M Air <small>Electro AI</small></span></span>
      <CartLink locale="pl" />
      <nav className="language-control" aria-label="Wybór języka">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Switch the document language on navigation. */}
        <a href="/" hrefLang="ro" lang="ro">RO</a>
        <a href="/en" hrefLang="en" lang="en">EN</a>
        <a href="/uk" hrefLang="uk" lang="uk">UA</a>
        <a href="/pl" hrefLang="pl" lang="pl" aria-current="page">PL</a>
      </nav>
    </div></header>
  );
}
