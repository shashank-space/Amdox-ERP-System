import { Request, Response } from "express";
import arService from "../../services/finance/arService";

export const getInvoices = async (
  req: Request,
  res: Response
) => {
  const invoices =
    await arService.getInvoices();

  res.status(200).json({
    success: true,
    data: invoices,
  });
};

export const createInvoice = async (
  req: Request,
  res: Response
) => {
  const invoice =
    await arService.createInvoice(
      req.body
    );

  res.status(201).json({
    success: true,
    data: invoice,
  });
};