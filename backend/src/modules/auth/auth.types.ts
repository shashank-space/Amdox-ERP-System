export interface IUser {
  name: string;
  email: string;
  password: string;
  role?: "admin" | "manager" | "employee";
}

export interface ILogin {
  email: string;
  password: string;
}

export interface IAuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}