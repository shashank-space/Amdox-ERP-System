import { Request, Response, NextFunction } from "express";

export const requirePermission =
  (permission: string) =>
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const userPermissions =
      req.user?.permissions || [];

    if (
      !userPermissions.includes(permission)
    ) {
      return res.status(403).json({
        message: "Permission denied",
      });
    }

    next();
  };