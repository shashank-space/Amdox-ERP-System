/**
 * Returns true if value is null, undefined or empty string.
 */
export const isEmpty = (value: unknown): boolean => {
  return (
    value === null ||
    value === undefined ||
    value === ""
  );
};

/**
 * Returns initials from first and last name.
 */
export const getInitials = (
  firstName: string,
  lastName: string
): string => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
};

/**
 * Capitalize first letter.
 */
export const capitalize = (
  value: string
): string => {
  if (!value) return "";

  return value.charAt(0).toUpperCase() + value.slice(1);
};

/**
 * Generate random ID.
 */
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 12);
};

/**
 * Sleep helper.
 */
export const sleep = (
  ms: number
): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

/**
 * Deep clone object.
 */
export const deepClone = <T>(
  data: T
): T => {
  return structuredClone(data);
};

/**
 * Remove duplicate objects by key.
 */
export const uniqueBy = <T>(
  array: T[],
  key: keyof T
): T[] => {
  const map = new Map();

  array.forEach((item) => {
    map.set(item[key], item);
  });

  return [...map.values()];
};

/**
 * Convert string to title case.
 */
export const toTitleCase = (
  value: string
): string => {
  return value.replace(
    /\w\S*/g,
    (text) =>
      text.charAt(0).toUpperCase() +
      text.substring(1).toLowerCase()
  );
};

/**
 * Delay async execution.
 */
export const wait = async (
  milliseconds: number
): Promise<void> => {
  await sleep(milliseconds);
};