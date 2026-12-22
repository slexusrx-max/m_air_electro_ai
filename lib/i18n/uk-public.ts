export const ukrainianPublicRoutes = ["/uk", "/uk/marketplace/solar", "/uk/marketplace/water", "/uk/calculators/battery"] as const;
export type UkrainianPublicRoute = (typeof ukrainianPublicRoutes)[number];
export function isUkrainianPublicPath(path: string): boolean {
  return ukrainianPublicRoutes.some(route => route === path.split(/[?#]/)[0]);
}
