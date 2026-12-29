// Renogy EU returned 404 for both the family and the only feed variant
// on 2026-12-29. Keep the issued mapping for audit and eventual revalidation.
const flexible175 = "https://eu.renogy.com/products/175-watt-12-volt-flexible-monocrystalline-solar-panel";

export function pausedDestination(url: string) {
  return url === flexible175 || url === flexible175 + "?variant=46435549774081";
}
