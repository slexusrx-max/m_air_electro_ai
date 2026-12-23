export const supportedLocales = ["ro", "en", "uk", "pl"] as const;
export type Locale = (typeof supportedLocales)[number];

export const roles = ["client", "expert"] as const;
export type RegistrationRole = (typeof roles)[number];
export type MarketplaceRole = RegistrationRole | "admin";

export type Dictionary = Record<string, string>;
