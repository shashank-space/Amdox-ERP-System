import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import PurchaseOrder from "../../models/supplyChain/PurchaseOrder";
import Vendor from "../../models/supplyChain/Vendor";
import poService from "../../services/supplyChain/poService";

const mapPOStatus = (raw?: string) => {
  const upper = String(raw || "DRAFT").toUpperCase();
  if (upper === "APPROVED") return "APPROVED";
  if (upper === "RECEIVED" || upper === "COMPLETED" || upper === "DELIVERED") {
    return "RECEIVED";
  }
  if (upper === "CANCELLED") return "CANCELLED";
  return "DRAFT";
};

export const getPOs = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const pos = await PurchaseOrder.find()
      .populate("vendorId", "vendorName vendorCode email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: pos,
    });
  } catch (error) {
    next(error);
  }
};

export const createPO = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    let resolvedVendorId = req.body.vendorId;

    if (!resolvedVendorId || !mongoose.Types.ObjectId.isValid(resolvedVendorId)) {
      const vendorLabel = String(req.body.vendor || req.body.vendorName || "").trim();
      if (!vendorLabel) {
        res.status(400).json({
          success: false,
          message: "Vendor is required",
        });
        return;
      }

      let existingVendor = await Vendor.findOne({
        vendorName: new RegExp(`^${vendorLabel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i"),
      });

      if (!existingVendor) {
        existingVendor = await Vendor.create({
          vendorCode: `VND-${Date.now().toString().slice(-6)}`,
          vendorName: vendorLabel,
          status: "ACTIVE",
        });
      }

      resolvedVendorId = existingVendor._id;
    }

    const poNumber =
      String(req.body.poNumber || "").trim() ||
      `PO-${Date.now().toString().slice(-6)}`;

    const po = await poService.createPO({
      poNumber,
      vendorId: resolvedVendorId,
      orderDate: req.body.orderDate || new Date(),
      expectedDeliveryDate: req.body.expectedDeliveryDate || undefined,
      totalAmount: Number(req.body.totalAmount ?? 0),
      status: mapPOStatus(req.body.status),
    });

    const populated = await po.populate("vendorId", "vendorName vendorCode email");

    res.status(201).json({
      success: true,
      data: populated,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePOStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const po = await PurchaseOrder.findByIdAndUpdate(
      req.params.id,
      { status: mapPOStatus(req.body.status) },
      { new: true }
    ).populate("vendorId", "vendorName vendorCode email");

    if (!po) {
      res.status(404).json({
        success: false,
        message: "Purchase order not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: po,
    });
  } catch (error) {
    next(error);
  }
};

export const deletePO = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const deleted = await poService.deletePO(req.params.id);
    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "Purchase order not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Purchase order deleted",
    });
  } catch (error) {
    next(error);
  }
};
