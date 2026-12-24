export function PRKatalogLink({ locale }: { locale: "pl" | "ro" }) {
  const label = locale === "pl"
    ? "Profil M Air Electro AI w PRKatalog (otwiera się w nowej karcie)"
    : "Profilul M Air Electro AI în PRKatalog (în polonă, se deschide într-o filă nouă)";

  return (
    <a
      href="https://prkatalog.info/pl/strony/m-air-electro-ai"
      hrefLang="pl"
      target="_blank"
      rel="nofollow noopener noreferrer"
      aria-label={label}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-sky-800/25 bg-sky-50 px-4 text-sm font-semibold text-sky-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      PRKatalog <span aria-hidden="true">↗</span>
    </a>
  );
}
