"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n/types";
import { cartPath, maxUnits, readLines, setUnits, storageKey, units, type Line } from "@/lib/cart/state";
import { labels } from "@/lib/cart/labels";
import styles from "./cart.module.css";

function subscribe(update: () => void) {
  window.addEventListener("mair-cart", update);
  window.addEventListener("storage", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener("mair-cart", update);
    window.removeEventListener("storage", update);
    window.removeEventListener("pageshow", update);
  };
}

function snapshot(key: string) {
  try { return localStorage.getItem(key) ?? ""; } catch { return null; }
}

export function useCart(locale: Locale) {
  const key = storageKey(locale);
  const value = useSyncExternalStore(subscribe, () => snapshot(key), () => undefined);
  const [failed, setFailed] = useState(false);
  const lines = useMemo(() => readLines(value ?? null), [value]);
  function change(apply: (current: Line[]) => Line[]) {
    try {
      const next = apply(readLines(localStorage.getItem(key)));
      if (next.length) localStorage.setItem(key, JSON.stringify(next));
      else localStorage.removeItem(key);
      setFailed(false);
      window.dispatchEvent(new Event("mair-cart"));
      return true;
    } catch {
      setFailed(true);
      return false;
    }
  }
  return { lines, change, ready: value !== undefined, failed, unavailable: value === null };
}

function Icon() {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 3h3l3 13h11l3-10H6"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/>
  </svg>;
}

export function CartLink({ locale }: { locale: Locale }) {
  const { lines } = useCart(locale);
  const count = units(lines);
  return <Link className={styles.header} prefetch={false} href={cartPath(locale)} data-cart-link=""
    title={labels[locale].title} aria-label={labels[locale].title + " · " + count}>
    <Icon/><span>{labels[locale].title}</span><b aria-live="polite">{count}</b>
  </Link>;
}

export function AddToCart({ id, locale }: { id: string; locale: Locale }) {
  const { lines, change, ready, failed } = useCart(locale);
  const n = units(lines, id);
  const t = labels[locale];
  return <div className={styles.add}>
    <button type="button" disabled={!ready || n >= maxUnits} data-cart-add={id}
      onClick={() => change(current => setUnits(current, id, units(current, id) + 1))}>
      <Icon/>{n >= maxUnits ? t.max : t.add}
    </button>
    <span aria-live="polite">{n > 0 && <Link prefetch={false} href={cartPath(locale)}>{t.open} · {n} →</Link>}</span>
    {failed && <small role="alert">{t.storage}</small>}
  </div>;
}
