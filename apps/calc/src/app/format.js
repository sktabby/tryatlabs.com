export const CURRENCIES = { INR: "en-IN", USD: "en-US", GBP: "en-GB", EUR: "de-DE", AED: "en-AE", PKR: "en-PK" };

export function money(value, currency = "INR", decimals = 0) {
  return new Intl.NumberFormat(CURRENCIES[currency], {
    style: "currency",
    currency,
    minimumFractionDigits: decimals && !Number.isInteger(value) ? decimals : 0,
    maximumFractionDigits: decimals,
  }).format(value);
}

const plain = (v, digits) => v.toLocaleString("en-IN", { maximumFractionDigits: digits });

export function show({ kind, value }, currency, exact) {
  if (kind === "money") return money(value, currency, exact ? 2 : 0);
  if (kind === "percent") return `${plain(value, 2)}%`;
  if (kind === "number") return plain(value, 6);
  return value;
}
