export const SUPPORTED_LOCALES = ["en", "ar"] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];
export type Direction = "ltr" | "rtl";

export const RTL_LOCALES: readonly AppLocale[] = ["ar"];
export const DEFAULT_LOCALE: AppLocale = "en";
export const DEFAULT_DIRECTION: Direction = "ltr";

export function isSupportedLocale(value: string): value is AppLocale {
  return SUPPORTED_LOCALES.includes(value as AppLocale);
}

export function isDirection(value: string): value is Direction {
  return value === "ltr" || value === "rtl";
}

export function getDirectionFromLocale(locale: AppLocale): Direction {
  return RTL_LOCALES.includes(locale) ? "rtl" : "ltr";
}

export function getLocaleForDirection(direction: Direction): AppLocale {
  return direction === "rtl" ? "ar" : "en";
}
