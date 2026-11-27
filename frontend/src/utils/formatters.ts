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
  }).format(amount);
};

/**
 * Format percentage.
 */
export const formatPercentage = (
  value: number,
  decimals: number = 2
): string => {
  return `${value.toFixed(decimals)}%`;
};

/**
 * Format number with commas.
 */
export const formatNumber = (
  value: number
): string => {
  return new Intl.NumberFormat("en-IN").format(value);
};

/**
 * Format phone number.
 */
export const formatPhoneNumber = (
  phone: string
): string => {
  if (phone.length !== 10) {
    return phone;
  }

  return `${phone.slice(0, 5)} ${phone.slice(5)}`;
};

/**
 * Format full name.
 */
export const formatFullName = (
  firstName: string,
  lastName: string
): string => {
  return `${firstName} ${lastName}`.trim();
};

/**
 * Truncate text.
 */
export const truncateText = (
  text: string,
  maxLength: number
): string => {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.substring(0, maxLength)}...`;
};

/**
 * Format file size.
 */
export const formatFileSize = (
  bytes: number
): string => {
  if (bytes === 0) {
    return "0 Bytes";
  }

  const units = ["Bytes", "KB", "MB", "GB", "TB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));

  return `${(bytes / Math.pow(1024, index)).toFixed(2)} ${
    units[index]
  }`;
};

/**
 * Convert string to title case.
 */
export const toTitleCase = (
  value: string
): string => {
  return value.replace(
    /\w\S*/g,
    (word) =>
      word.charAt(0).toUpperCase() +
      word.substring(1).toLowerCase()
  );
};

/**
 * Format account number.
 */
export const formatAccountNumber = (
  accountNumber: string
): string => {
  return accountNumber.replace(
    /(.{4})/g,
    "$1 "
  ).trim();
};

/**
 * Format employee ID.
 */
export const formatEmployeeId = (
  id: string
): string => {
  return id.toUpperCase();
};