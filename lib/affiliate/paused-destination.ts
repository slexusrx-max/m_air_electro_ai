// Exact public destinations only. Keep catalog identities and issued mappings
// intact for comparison, audit and revalidation. A 404 says nothing about stock.
const flexible175 = "https://eu.renogy.com/products/175-watt-12-volt-flexible-monocrystalline-solar-panel";

export function pausedDestination(url: string) {
  // Renogy EU, 29 December 2026
  if (url === flexible175 || url === flexible175 + "?variant=46435549774081") {
    return { provider: "renogy", model: "RNG-175DB-H-EU" } as const;
  }
  // PECRON EU, 31 December 2026
  if (url === "https://eu.pecron.com/products/pecron-e1000lfp-portable-power-station") {
    return { provider: "pecron-eu", model: "E1000LFP" } as const;
  }
  if (url === "https://eu.pecron.com/products/pecron-e300lfp-solar-power-and-generator") {
    return { provider: "pecron-eu", model: "E300LFP" } as const;
  }
  // PECRON EU, 1 January 2027: only UK-labelled variants in the merchant product data.
  // Keep the editorial model; do not substitute a bundle or another market.
  if (url === "https://eu.pecron.com/products/pecron-e600lfp") {
    return { provider: "pecron-eu", model: "E600LFP" } as const;
  }
  return null;
}

export type PausedDestination = NonNullable<ReturnType<typeof pausedDestination>>;
