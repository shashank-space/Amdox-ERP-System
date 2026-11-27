import api from "./api";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  tenantId?: string;
  isActive?: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Permission {
  name: string;
  enabled: boolean;
}

class AuthService {
  /* ===========================
     Authentication
  =========================== */

  async login(
    data: LoginRequest
  ): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(
      "/auth/login",
      data
    );

    return response.data;
  }

  async register(
    data: RegisterRequest
  ): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>(
      "/auth/register",
      data
    );

    return response.data;
  }

  async getCurrentUser(): Promise<User> {
    const response = await api.get<User>(
      "/auth/me"
    );

    return response.data;
  }

  logout(): void {
    localStorage.removeItem("token");
  }

  setToken(token: string): void {
    localStorage.setItem("token", token);
  }

  getToken(): string | null {
    return localStorage.getItem("token");
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /* ===========================
     User Management
  =========================== */

  async getUsers(): Promise<User[]> {
    const response = await api.get<{ data?: User[] } | User[]>("/users");
    if (Array.isArray(response.data)) {
      return response.data;
    }
    return response.data?.data ?? [];
  }

  async getUserById(id: string): Promise<User | null> {
    const response = await api.get<{ data?: User } | User>(`/users/${id}`);
    if (response.data && "data" in response.data) {
      return response.data.data ?? null;
    }
    return (response.data as User) ?? null;
  }

  async createUser(data: RegisterRequest) {
    const response = await api.post(
      "/auth/users",
      data
    );

    return response.data;
  }

  async updateUser(
    id: string,
    data: Partial<User>
  ) {
    const response = await api.put(
      `/auth/users/${id}`,
      data
    );

    return response.data;
  }

  async deleteUser(id: string) {
    const response = await api.delete(
      `/auth/users/${id}`
    );

    return response.data;
  }

  /* ===========================
     Role Management
  =========================== */

  async getRoles() {
    const response = await api.get(
      "/roles"
    );

    return response.data;
  }

  async getRoleById(id: string) {
    const response = await api.get(
      `/roles/${id}`
    );

    return response.data;
  }

  async createRole(data: {
    name: string;
  }) {
    const response = await api.post(
      "/roles",
      data
    );

    return response.data;
  }

  async updateRole(
    id: string,
    data: {
      name: string;
    }
  ) {
    const response = await api.put(
      `/roles/${id}`,
      data
    );

    return response.data;
  }

  async deleteRole(id: string) {
    const response = await api.delete(
      `/roles/${id}`
    );

    return response.data;
  }

  async updateRolePermissions(
    roleId: string,
    permissions: Permission[]
  ) {
    const response = await api.put(
      `/roles/${roleId}/permissions`,
      {
        permissions,
      }
    );

    return response.data;
  }

  /* ===========================
     Password
  =========================== */

  async forgotPassword(
    email: string
  ) {
    const response = await api.post(
      "/auth/forgot-password",
      {
        email,
      }
    );

    return response.data;
  }

  async resetPassword(
    token: string,
    password: string
  ) {
    const response = await api.post(
      "/auth/reset-password",
      {
        token,
        password,
      }
    );

    return response.data;
  }
}

export default new AuthService();