import "express";

declare global {
  namespace Express {
    interface UserPayload {
      userId: string;
      email?: string;
      tenantId?: string;
      role?: string;
      permissions?: string[];
    }

    interface Request {
      user?: UserPayload;
    }
  }
}

export {};