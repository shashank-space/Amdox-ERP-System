import { Request, Response } from "express";
import tenantService from "../services/tenantService";

export const getTenants = async (
  req: Request,
  res: Response
) => {
  const tenants =
    await tenantService.getAllTenants();

  return res.status(200).json({
    success: true,
    data: tenants,
  });
};

export const getTenant = async (
  req: Request,
  res: Response
) => {
  const tenant =
    await tenantService.getTenantById(
      req.params.id
    );

  return res.status(200).json({
    success: true,
    data: tenant,
  });
};