export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
  tenantId: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface RegisterDTO {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}