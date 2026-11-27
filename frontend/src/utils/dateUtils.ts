/**
 * Format date.
 */
export const formatDate = (
  date: string | Date,
  locale: string = "en-IN"
): string => {
  return new Date(date).toLocaleDateString(locale);
};

/**
 * Format date & time.
 */
export const formatDateTime = (
  date: string | Date,
  locale: string = "en-IN"
): string => {
  return new Date(date).toLocaleString(locale);
};

/**
 * Returns today's date.
 */
export const getToday = (): string => {
  return new Date().toISOString().split("T")[0];
};

/**
 * Add days to date.
 */
export const addDays = (
  date: string | Date,
  days: number
): Date => {
  const result = new Date(date);

  result.setDate(result.getDate() + days);

  return result;
};

/**
 * Subtract days from date.
 */
export const subtractDays = (
  date: string | Date,
  days: number
): Date => {
  const result = new Date(date);

  result.setDate(result.getDate() - days);

  return result;
};

/**
 * Difference in days.
 */
export const differenceInDays = (
  startDate: string | Date,
  endDate: string | Date
): number => {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();

  return Math.ceil(
    (end - start) / (1000 * 60 * 60 * 24)
  );
};

/**
 * Check whether date is today.
 */
export const isToday = (
  date: string | Date
): boolean => {
  return (
    formatDate(date) === formatDate(new Date())
  );
};

/**
 * Start of current month.
 */
export const startOfMonth = (): Date => {
  const today = new Date();

  return new Date(
    today.getFullYear(),
    today.getMonth(),
    1
  );
};

/**
 * End of current month.
 */
export const endOfMonth = (): Date => {
  const today = new Date();

  return new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0
  );
};

/**
 * Calculate age.
 */
export const calculateAge = (
  birthDate: string | Date
): number => {
  const dob = new Date(birthDate);
  const today = new Date();

  let age =
    today.getFullYear() - dob.getFullYear();

  const monthDifference =
    today.getMonth() - dob.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getDate() < dob.getDate())
  ) {
    age--;
  }

  return age;
};

/**
 * Relative time.
 */
export const getRelativeTime = (
  date: string | Date
): string => {
  const seconds = Math.floor(
    (Date.now() - new Date(date).getTime()) /
      1000
  );

  if (seconds < 60) {
    return "Just now";
  }

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes} minute(s) ago`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} hour(s) ago`;
  }

  const days = Math.floor(hours / 24);

  if (days < 30) {
    return `${days} day(s) ago`;
  }

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `${months} month(s) ago`;
  }

  const years = Math.floor(months / 12);

  return `${years} year(s) ago`;
};