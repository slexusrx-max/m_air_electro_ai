export function PausedOffer({ id, ro }: { id: string; ro: boolean }) {
  return <span role="note" className="safety-note supplier-market-notice"
    data-supplier="renogy" data-supplier-product={id}
    data-market-status="destination-paused" data-tracking-status="disabled">
    {ro
      ? "Pagina Renogy EU pentru panoul flexibil de 175 W nu se deschide. Am suspendat linkul pentru acest model."
      : "The Renogy EU page for the flexible 175 W panel is unavailable. We’ve paused the link for this model."}
  </span>;
}
