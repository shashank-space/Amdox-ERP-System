export type UserRole =
  | "super_admin"
  | "tenant_admin"
  | "hr_manager"
  | "finance_manager"
  | "project_manager"
  | "employee";

export interface Permission {
  _id: string;
  name: string;
  description?: string;
  module: string;
}

export interface Role {
  _id: string;
  name: UserRole;
  permissions: Permission[];
}

export interface User {
  _id: string;

  firstName: string;
  lastName: string;

  email: string;

  role: UserRole;

  tenantId: string;

  isActive: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  tenantId?: string;
  companyName?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;

  token: string;

  user: User;
}

export interface JwtPayload {
  id: string;
  email: string;
  role: UserRole;
  tenantId: string;
}

export interface AuthState {
  user: User | null;

  token: string | null;

  isAuthenticated: boolean;

  loading: boolean;

  error: string | null;
}