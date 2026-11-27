import { Request, Response } from "express";
import vendorService from "../../services/supplyChain/vendorService";

export const getVendors = async (
  req: Request,
  res: Response
) => {
  const vendors =
    await vendorService.getVendors();

  res.status(200).json({
    success: true,
    data: vendors,
  });
};

export const createVendor = async (
  req: Request,
  res: Response
) => {
  const vendor =
    await vendorService.createVendor(
      req.body
    );

  res.status(201).json({
    success: true,
    data: vendor,
  });
};