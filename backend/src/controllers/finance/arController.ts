import { Request, Response, NextFunction } from "express";
import arService from "../../services/finance/arService";
import Invoice from "../../models/finance/Invoice";

export const getInvoices = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const invoices = await arService.getInvoices();

    res.status(200).json({
      success: true,
      data: invoices,
    });
  } catch (error) {
    next(error);
  }
};

export const createInvoice = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const invoiceNumber =
      req.body.invoiceNumber?.trim() ||
      req.body.invoiceNo?.trim() ||
      `AR-${Date.now().toString().slice(-6)}`;

    const rawStatus = String(req.body.status || "SENT").toUpperCase();
    const mappedStatus =
      rawStatus === "PAID" || rawStatus === "RECEIVED"
        ? "PAID"
        : rawStatus === "OVERDUE"
        ? "OVERDUE"
        : rawStatus === "DRAFT"
        ? "DRAFT"
        : "SENT";

    const payload = {
      invoiceNumber,
      customerName:
        req.body.customerName?.trim() ||
        req.body.customer?.trim() ||
        "Customer",
      invoiceDate: req.body.invoiceDate || new Date(),
      dueDate: req.body.dueDate || undefined,
      totalAmount: Number(req.body.totalAmount ?? req.body.amount ?? 0),
      status: mappedStatus,
    };

    const invoice = await arService.createInvoice(payload);

    res.status(201).json({
      success: true,
      data: invoice,
    });
  } catch (error) {
    next(error);
  }
};

export const updateInvoiceStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status || "PAID" },
      { new: true }
    );

    if (!invoice) {
      res.status(404).json({
        success: false,
        message: "Invoice not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: invoice,
    });
  } catch (error) {
    next(error);
  }
};
