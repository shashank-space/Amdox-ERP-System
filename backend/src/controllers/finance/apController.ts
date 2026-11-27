import { Request, Response } from "express";
import apService from "../../services/finance/apService";

export const getPayments = async (
  req: Request,
  res: Response
) => {
  const payments =
    await apService.getPayments();

  res.status(200).json({
    success: true,
    data: payments,
  });
};

export const createPayment = async (
  req: Request,
  res: Response
) => {
  const payment =
    await apService.createPayment(
      req.body
    );

  res.status(201).json({
    success: true,
    data: payment,
  });
};