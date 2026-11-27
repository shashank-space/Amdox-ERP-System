import {
  Request,
  Response,
  NextFunction
} from "express";

const tenantContext = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const tenantId = req.headers["x-tenant-id"];

  req.body.tenantId = tenantId;

  next();
};

export default tenantContext;