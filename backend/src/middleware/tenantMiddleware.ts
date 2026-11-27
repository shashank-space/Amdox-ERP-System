import {
  Request,
  Response,
  NextFunction,
} from "express";

const tenantGuard = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Prefer tenantId from authenticated JWT
  const jwtTenantId = req.user?.tenantId;

  // Fallback to x-tenant-id header
  const headerTenantId = req.headers["x-tenant-id"];

  const tenantId =
    jwtTenantId ||
    (typeof headerTenantId === "string"
      ? headerTenantId
      : undefined);

  if (!tenantId) {
    res.status(403).json({
      success: false,
      message: "Tenant required",
      code: "TENANT_REQUIRED",
    });
    return;
  }

  // Keep tenantId available for controllers/services
  if (req.user) {
    req.user.tenantId = String(tenantId);
  }

  next();
};

export default tenantGuard;