export type DateInput = string | number | Date;

export type FormatDateOptions = Intl.DateTimeFormatOptions & {
  locale?: Intl.LocalesArgument;
};

export function formatDateTime(
  value: DateInput,
  { locale = "en-SA", ...options }: FormatDateOptions = {}
) {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    ...options,
  }).format(new Date(value));
}

export function formatShortDate(
  value: DateInput,
  { locale = "en-SA", ...options }: FormatDateOptions = {}
) {
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    ...options,
  }).format(new Date(value));
}

export function formatTime(
  value: DateInput,
  { locale = "en-SA", ...options }: FormatDateOptions = {}
) {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    ...options,
  }).format(new Date(value));
}
