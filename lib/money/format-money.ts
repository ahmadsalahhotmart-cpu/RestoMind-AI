export type FormatCurrencyOptions = {
  currency?: string;
  locale?: Intl.LocalesArgument;
  maximumFractionDigits?: number;
  minimumFractionDigits?: number;
};

export function formatCurrency(
  value: number,
  {
    currency = "SAR",
    locale = "en-SA",
    maximumFractionDigits = 0,
    minimumFractionDigits,
  }: FormatCurrencyOptions = {}
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits,
    ...(minimumFractionDigits !== undefined ? { minimumFractionDigits } : {}),
  }).format(value);
}

export function formatSar(
  value: number,
  options: Omit<FormatCurrencyOptions, "currency"> = {}
) {
  return formatCurrency(value, { ...options, currency: "SAR" });
}
