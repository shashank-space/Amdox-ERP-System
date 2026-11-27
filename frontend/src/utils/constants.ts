/**
 * API
 */
export const API_TIMEOUT = 30000;

export const DRAWER_WIDTH = 260;

export const DEFAULT_PAGE_SIZE = 10;

export const DEFAULT_PAGE = 1;

/**
 * Local Storage Keys
 */
export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "user",
  TENANT: "tenant",
  THEME: "theme",
  LANGUAGE: "language",
} as const;

/**
 * Application Routes
 */
export const ROUTES = {
  LOGIN: "/login",
  DASHBOARD: "/dashboard",

  HR: "/hr",
  EMPLOYEES: "/hr/employees",
  ATTENDANCE: "/hr/attendance",
  LEAVE: "/hr/leave",
  PAYROLL: "/hr/payroll",

  FINANCE: "/finance",
  LEDGER: "/finance/ledger",
  PAYABLES: "/finance/payables",
  RECEIVABLES: "/finance/receivables",

  SUPPLY_CHAIN: "/supply-chain",
  INVENTORY: "/supply-chain/inventory",
  PURCHASE_ORDERS: "/supply-chain/purchase-orders",
  VENDORS: "/supply-chain/vendors",

  PROJECTS: "/projects",

  REPORTS: "/reports",

  SETTINGS: "/settings",
} as const;

/**
 * User Roles
 */
export const ROLES = {
  SUPER_ADMIN: "super_admin",
  TENANT_ADMIN: "tenant_admin",
  HR_MANAGER: "hr_manager",
  FINANCE_MANAGER: "finance_manager",
  PROJECT_MANAGER: "project_manager",
  EMPLOYEE: "employee",
} as const;

/**
 * Employee Status
 */
export const EMPLOYEE_STATUS = [
  "active",
  "inactive",
  "terminated",
] as const;

/**
 * Leave Status
 */
export const LEAVE_STATUS = [
  "Pending",
  "Approved",
  "Rejected",
] as const;

/**
 * Purchase Order Status
 */
export const PURCHASE_ORDER_STATUS = [
  "Draft",
  "Pending",
  "Approved",
  "Delivered",
  "Cancelled",
] as const;

/**
 * Notification Types
 */
export const NOTIFICATION_TYPES = [
  "info",
  "success",
  "warning",
  "error",
] as const;

/**
 * Theme
 */
export const THEME_MODE = {
  LIGHT: "light",
  DARK: "dark",
} as const;

/**
 * Currency
 */
export const DEFAULT_CURRENCY = "INR";

export const DEFAULT_LOCALE = "en-IN";

/**
 * Date Formats
 */
export const DATE_FORMAT = "dd/MM/yyyy";

export const DATE_TIME_FORMAT = "dd/MM/yyyy HH:mm";

/**
 * Pagination
 */
export const PAGINATION = {
  PAGE: 1,
  LIMIT: 10,
} as const;