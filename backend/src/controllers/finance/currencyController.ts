import { Request, Response } from "express";
import currencyService from "../../services/finance/currencyService";

export const getCurrencies = async (
  req: Request,
  res: Response
) => {
  const currencies =
    await currencyService.getCurrencies();

  res.status(200).json({
    success: true,
    data: currencies,
  });
};

export const createCurrency = async (
  req: Request,
  res: Response
) => {
  const currency =
    await currencyService.createCurrency(
      req.body
    );

  res.status(201).json({
    success: true,
    data: currency,
  });
};