import type { PausedDestination } from "@/lib/affiliate/paused-destination";

export function PausedOffer({ id, ro, paused }: { id: string; ro: boolean; paused: PausedDestination }) {
  const message = paused.provider === "pecron-eu"
    ? (ro
      ? `Linkul PECRON EU nu mai deschide pagina modelului ${paused.model}. Îl poți compara în continuare.`
      : `The PECRON EU link no longer opens the ${paused.model} page. You can still compare this model.`)
    : (ro
      ? "Pagina Renogy EU pentru panoul flexibil de 175 W nu se deschide. Am suspendat linkul pentru acest model."
      : "The Renogy EU page for the flexible 175 W panel is unavailable. We’ve paused the link for this model.");
  return <span role="note" className="safety-note supplier-market-notice"
    data-supplier={paused.provider} data-supplier-product={id}
    data-market-status="destination-paused" data-tracking-status="disabled">
    {message}
  </span>;
}
