import { Request, Response, NextFunction } from "express";
import apService from "../../services/finance/apService";
import Payment from "../../models/finance/Payment";

export const getPayments = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const payments = await apService.getPayments();

    res.status(200).json({
      success: true,
      data: payments,
    });
  } catch (error) {
    next(error);
  }
};

export const createPayment = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const invoiceNumber =
      req.body.invoiceNumber?.trim() ||
      req.body.invoiceNo?.trim() ||
      `AP-${Date.now().toString().slice(-6)}`;

    const paymentNumber =
      req.body.paymentNumber?.trim() || invoiceNumber;

    const payload = {
      paymentNumber,
      vendorName: req.body.vendorName?.trim() || req.body.vendor?.trim() || "Vendor",
      invoiceNumber,
      amount: Number(req.body.amount ?? 0),
      dueDate: req.body.dueDate || undefined,
      paymentDate: req.body.paymentDate || new Date(),
      status: req.body.status || "Pending",
      paymentMethod: req.body.paymentMethod || "BANK_TRANSFER",
    };

    const payment = await apService.createPayment(payload);

    res.status(201).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePaymentStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status || "Paid" },
      { new: true }
    );

    if (!payment) {
      res.status(404).json({
        success: false,
        message: "Payable record not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};
