import { Request, Response, NextFunction } from "express";
import vendorService from "../../services/supplyChain/vendorService";

export const getVendors = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const vendors = await vendorService.getVendors();

    res.status(200).json({
      success: true,
      data: vendors,
    });
  } catch (error) {
    next(error);
  }
};

export const createVendor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const vendorName = String(
      req.body.vendorName || req.body.name || req.body.company || ""
    ).trim();

    if (!vendorName) {
      res.status(400).json({
        success: false,
        message: "Vendor name is required",
      });
      return;
    }

    const vendorCode =
      String(req.body.vendorCode || "").trim() ||
      `VND-${Date.now().toString().slice(-6)}`;

    const rawStatus = String(req.body.status || "ACTIVE").toUpperCase();
    const status = rawStatus === "INACTIVE" ? "INACTIVE" : "ACTIVE";

    const vendor = await vendorService.createVendor({
      vendorCode,
      vendorName,
      email: req.body.email?.trim() || undefined,
      phone: req.body.phone?.trim() || undefined,
      address: req.body.address?.trim() || undefined,
      rating: Number(req.body.rating ?? 5),
      status,
    });

    res.status(201).json({
      success: true,
      data: vendor,
    });
  } catch (error) {
    next(error);
  }
};
