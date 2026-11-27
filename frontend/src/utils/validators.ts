/**
 * Check if email is valid.
 */
export const isValidEmail = (
  email: string
): boolean => {
  const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email);
};

/**
 * Check if phone number is valid.
 * Supports 10-digit numbers.
 */
export const isValidPhone = (
  phone: string
): boolean => {
  const regex = /^[6-9]\d{9}$/;

  return regex.test(phone);
};

/**
 * Check password strength.
 * Minimum:
 * - 8 characters
 * - 1 uppercase
 * - 1 lowercase
 * - 1 number
 * - 1 special character
 */
export const isStrongPassword = (
  password: string
): boolean => {
  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&^()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

  return regex.test(password);
};

/**
 * Required field validation.
 */
export const isRequired = (
  value: unknown
): boolean => {
  if (value === null || value === undefined) {
    return false;
  }

  if (typeof value === "string") {
    return value.trim().length > 0;
  }

  return true;
};

/**
 * Validate URL.
 */
export const isValidUrl = (
  url: string
): boolean => {
  try {
    new URL(url);

    return true;
  } catch {
    return false;
  }
};

/**
 * Check numeric value.
 */
export const isNumeric = (
  value: string
): boolean => {
  return !isNaN(Number(value));
};

/**
 * Check positive number.
 */
export const isPositiveNumber = (
  value: number
): boolean => {
  return value > 0;
};

/**
 * Minimum length validation.
 */
export const hasMinLength = (
  value: string,
  length: number
): boolean => {
  return value.trim().length >= length;
};

/**
 * Maximum length validation.
 */
export const hasMaxLength = (
  value: string,
  length: number
): boolean => {
  return value.trim().length <= length;
};

/**
 * Match two values.
 */
export const isMatch = (
  value1: string,
  value2: string
): boolean => {
  return value1 === value2;
};