/**
 * Supported currency symbols.
 */
const currencySymbols: Record<string, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
  AUD: "A$",
  CAD: "C$",
};

/**
 * Get currency symbol.
 */
export const getCurrencySymbol = (
  currency: string = "INR"
): string => {
  return currencySymbols[currency] ?? currency;
};

/**
 * Format currency.
 */
export const formatCurrency = (
  amount: number,
  currency: string = "INR",
  locale: string = "en-IN"
): string => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Round to decimal places.
 */
export const roundAmount = (
  amount: number,
  decimals: number = 2
): number => {
  return Number(amount.toFixed(decimals));
};

/**
 * Calculate tax amount.
 */
export const calculateTax = (
  amount: number,
  taxRate: number
): number => {
  return roundAmount((amount * taxRate) / 100);
};

/**
 * Calculate discount amount.
 */
export const calculateDiscount = (
  amount: number,
  discountRate: number
): number => {
  return roundAmount((amount * discountRate) / 100);
};

/**
 * Calculate net amount after tax and discount.
 */
export const calculateNetAmount = (
  amount: number,
  taxRate: number,
  discountRate: number = 0
): number => {
  const discount = calculateDiscount(amount, discountRate);
  const taxableAmount = amount - discount;
  const tax = calculateTax(taxableAmount, taxRate);

  return roundAmount(taxableAmount + tax);
};

/**
 * Parse formatted currency string.
 */
export const parseCurrency = (
  value: string
): number => {
  const parsed = Number(
    value.replace(/[^\d.-]/g, "")
  );

  return Number.isNaN(parsed) ? 0 : parsed;
};

/**
 * Convert currency using exchange rate.
 */
export const convertCurrency = (
  amount: number,
  exchangeRate: number
): number => {
  return roundAmount(amount * exchangeRate);
};

/**
 * Calculate percentage change.
 */
export const calculatePercentageChange = (
  current: number,
  previous: number
): number => {
  if (previous === 0) {
    return 0;
  }

  return roundAmount(
    ((current - previous) / previous) * 100
  );
};