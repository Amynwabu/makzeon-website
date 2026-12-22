export const PAYMENT_BRAND = {
  black: "#0b0d0c",
  charcoal: "#171a18",
  green: "#0EA5E9",
  greenDark: "#0284C7",
  white: "#ffffff",
  border: "#e5e7eb",
} as const;

export function formatMoney(amount: number, currency = "gbp") {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: currency.toUpperCase() }).format(amount / 100);
}
