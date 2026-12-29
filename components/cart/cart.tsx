"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n/types";
import { labels } from "@/lib/cart/labels";
import { maxUnits, setUnits, units } from "@/lib/cart/state";
import { useCart } from "./controls";
import styles from "./cart.module.css";

export type CartItem = {
  id: string; title: string; merchant: string; sku?: string; image?: string;
  details?: string; action: ReactNode;
};

export function Cart({ locale, items }: { locale: Locale; items: CartItem[] }) {
  const t = labels[locale];
  const { lines, ready, failed, unavailable, change } = useCart(locale);
  const [confirm, setConfirm] = useState(false);
  const [copy, setCopy] = useState<{ text: string; manual: boolean }>();
  const browse = useRef<HTMLAnchorElement>(null);
  const rows = lines.flatMap(line => {
    const item = items.find(p => p.id === line.id);
    return item ? [{ ...item, quantity: line.quantity }] : [];
  });
  const groups = [...new Set(rows.map(p => p.merchant))].map(merchant => ({
    merchant, products: rows.filter(p => p.merchant === merchant),
  }));
  const text = groups.map(g => [g.merchant, ...g.products.map(p =>
    p.quantity + " × " + p.title + (p.sku ? " · " + p.sku : ""))].join("\n")).join("\n\n");
  async function copyList() {
    try {
      await navigator.clipboard.writeText(text);
      setCopy({ text, manual: false });
    } catch { setCopy({ text, manual: true }); }
  }
  function remove(id?: string) {
    if (change(current => id ? setUnits(current, id, 0) : [])) {
      setConfirm(false);
      requestAnimationFrame(() => (document.querySelector<HTMLButtonElement>("[data-cart-remove]") ?? browse.current)?.focus());
    }
  }
  const more = locale === "uk" ? "/uk" : locale === "pl" ? "/pl" : locale === "en" ? "/en/marketplace" : "/marketplace";
  return <section className={styles.cart} aria-busy={!ready} data-cart-ready={ready}>
    <div className={styles.intro}>
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
      <small>{t.local}</small>
    </div>
    {(failed || unavailable) && <p role="alert">{t.storage}</p>}
    {ready && !lines.length && !unavailable && !failed && <h2>{t.empty}</h2>}
    {lines.length !== rows.length && <div className={styles.tools}>
      <p role="status">{t.missing}</p>
      <button type="button" data-cart-remove-missing="" onClick={() => {
        const missing = new Set(lines.filter(line => !items.some(p => p.id === line.id)).map(line => line.id));
        if (change(current => current.filter(line => !missing.has(line.id)))) {
          setConfirm(false);
          requestAnimationFrame(() => (document.querySelector<HTMLButtonElement>("[data-cart-remove]") ?? browse.current)?.focus());
        }
      }}>{t.removeMissing}</button>
    </div>}
    {lines.length > 0 && <>
      <div className={styles.tools}>
        <strong aria-live="polite">{t.total} · <span data-cart-total="">{units(rows)}</span></strong>
        {rows.length > 0 && <button type="button" data-cart-copy="" onClick={copyList}>{t.copy}</button>}
        {!confirm ? <button type="button" data-cart-clear="" onClick={() => setConfirm(true)}>{t.clear}</button> :
          <div className={styles.confirm} role="group" aria-label={t.confirm}>
            <span>{t.confirm}</span>
            <button type="button" onClick={() => setConfirm(false)}>{t.cancel}</button>
            <button type="button" data-cart-confirm="" onClick={() => remove()}>{t.clear}</button>
          </div>}
      </div>
      {copy?.text === text && text && (copy.manual ?
        <label>{t.manual}<textarea readOnly value={text} rows={4} onFocus={e => e.target.select()}/></label> :
        <p role="status">{t.copied}</p>)}
      {groups.map(({merchant, products}) => <section className={styles.group} key={merchant}>
        <h2>{merchant}</h2>
        {products.map(p => <article className={styles.line} key={p.id} data-cart-line={p.id}>
          <div className={styles.about}>
            {p.image && <Image src={p.image} width={90} height={80} unoptimized alt="" referrerPolicy="no-referrer"/>}
            <div>
              <h3>{p.title}</h3>
              {p.sku && <small>{p.sku}</small>}
              {p.id === "renogy-panel-200" && <small>{locale === "ro" ? "Verifică varianta RSP200DC-EU (1 × 200 W). Magazinul poate afișa inițial un set." : "Check for RSP200DC-EU (1 × 200 W). The store may show a bundle first."}</small>}
              {p.details && <Link href={p.details} prefetch={false}>{t.details} →</Link>}
            </div>
          </div>
          <div className={styles.stepper}>
            <button type="button" aria-label={t.less + " · " + p.title} disabled={p.quantity === 1}
              onClick={() => change(current => setUnits(current, p.id, units(current,p.id) - 1))}>−</button>
            <output aria-label={t.quantity + " · " + p.title}>{p.quantity}</output>
            <button type="button" aria-label={t.more + " · " + p.title} disabled={p.quantity >= maxUnits}
              onClick={() => change(current => setUnits(current, p.id, units(current,p.id) + 1))}>+</button>
            <button type="button" data-cart-remove="" aria-label={t.remove + " · " + p.title} onClick={() => remove(p.id)}>{t.remove}</button>
          </div>
          <div className={styles.visit}>{p.action}</div>
        </article>)}
      </section>)}
    </>}
    <Link className="button-outline" ref={browse} href={more}>← {t.browse}</Link>
  </section>;
}
