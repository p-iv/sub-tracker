export type CurrencyCode = "PLN" | "EUR" | "USD";

const RATES_TO_PLN: Record<string, number> = {
  PLN: 1,
  EUR: 4.3,
  USD: 4.0,
};

export function toCurrencyMinor(
  amountMinor: number,
  fromCurrency: string,
  toCurrency: CurrencyCode = "PLN",
  rates: Record<string, number> = RATES_TO_PLN,
): number {
  const fromRate = rates[fromCurrency.toUpperCase()];
  const toRate = rates[toCurrency];

  if (!fromRate || !toRate) {
    return amountMinor;
  }

  return Math.round((amountMinor * fromRate) / toRate);
}
