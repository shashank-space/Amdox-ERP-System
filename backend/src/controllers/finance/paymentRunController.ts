import { Request, Response, NextFunction } from "express";
import PaymentRun from "../../models/finance/PaymentRun";

export const getPaymentRuns = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const runs = await PaymentRun.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: runs,
    });
  } catch (error) {
    next(error);
  }
};

export const createPaymentRun = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const batchNo =
      req.body.batchNo?.trim() ||
      `BATCH-${Date.now().toString().slice(-6)}`;

    const run = await PaymentRun.create({
      batchNo,
      paymentDate: req.body.paymentDate || new Date(),
      totalPayments: Number(req.body.totalPayments ?? 0),
      totalAmount: Number(req.body.totalAmount ?? 0),
      status: req.body.status || "Completed",
    });

    res.status(201).json({
      success: true,
      data: run,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePaymentRunStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const run = await PaymentRun.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status || "Completed" },
      { new: true }
    );

    if (!run) {
      res.status(404).json({
        success: false,
        message: "Payment run not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: run,
    });
  } catch (error) {
    next(error);
  }
};
