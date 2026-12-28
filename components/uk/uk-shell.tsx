import { ukrainianProducts } from "@/lib/cart/regions";
import { AddToCart, CartLink } from "@/components/cart/controls";
import Link from "next/link";
import { BrandMark } from "@/components/brand-artwork";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";
import type { UkrainianPublicRoute } from "@/lib/i18n/uk-public";

const links = [
  ["/uk", "Головна"],
  ["/uk/marketplace/solar", "Сонячні панелі"],
  ["/uk/calculators/battery", "Резервне живлення"],
  ["/uk/marketplace/water", "Очищення води"],
] as const;

export function ukMetadata(path: UkrainianPublicRoute, title: string, description: string) {
  const metadata = buildMetadata({ locale: "uk", title, description, path });
  return path === "/uk" ? { ...metadata, alternates: { canonical: absoluteUrl("/uk"), languages: { ro: absoluteUrl("/"), en: absoluteUrl("/en"), uk: absoluteUrl("/uk"), pl: absoluteUrl("/pl"), "x-default": absoluteUrl("/") } } } : metadata;
}

export function UkShell({ current, children }: { current: UkrainianPublicRoute | "/uk/cart"; children: React.ReactNode }) {
  return <div className="platform-root uk-platform">
    <a className="skip-link" href="#main-content">Перейти до вмісту</a>
    <header className="commerce-header uk-header"><div className="uk-header-inner">
      <Link aria-label="M Air Electro AI" className="brand-name" href="/uk"><BrandMark/><span>M Air <small>Electro AI</small></span></Link>
      <CartLink locale="uk" />
      <div className="language-control" aria-label="Мова">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Reload the root layout to set the document language. */}
        <a href="/" lang="ro" hrefLang="ro">RO</a>
        <a href="/en" lang="en" hrefLang="en">EN</a>
        <Link href="/uk" lang="uk" hrefLang="uk" aria-current="page">UA</Link>
        <a href="/pl" lang="pl" hrefLang="pl">PL</a>
      </div>
      <nav aria-label="Головна навігація" className="uk-nav">{links.map(([href, title]) => <Link href={href} key={href} aria-current={current === href ? "page" : undefined}>{title}</Link>)}</nav>
    </div></header>
    <main id="main-content" tabIndex={-1} className="uk-main">
      <p className="uk-notice">Незалежний довідник для покупців. Ми не продаємо та не встановлюємо обладнання. Посилання на українських продавців у цьому розділі є звичайними, не партнерськими.</p>
      {children}
    </main>
    <footer className="uk-footer"><strong>M Air Electro AI</strong><p>Україномовний розділ розвивається. Повний каталог і правила сайту наразі доступні румунською та англійською.</p><div className="uk-actions"><a className="button-outline" href="/en/marketplace" lang="en">Повний каталог (EN)</a><a className="button-outline" href="/en/privacy">Конфіденційність (EN)</a><a className="button-outline" href="/en/affiliate-disclosure">Партнерські посилання (EN)</a><a className="button-outline" href="mailto:contact@mairelectroai.com">Звʼязок</a></div></footer>
  </div>;
}

export function LocalProduct({ code, description, children }: { code: keyof typeof ukrainianProducts; description: string; children?: React.ReactNode }) {
  const { id, title, href } = ukrainianProducts[code];
  return <article className="content-panel uk-card"><h3>{title}</h3><p>{description}</p>{children}<AddToCart id={id} locale="uk" /><a href={href} rel="noopener noreferrer" className="button-primary">Перевірити пропозицію у продавця ↗</a><small>Звичайне посилання; наявність, доставка та оплата перевіряються у продавця.</small></article>;
}
