import { Request, Response, NextFunction } from "express";
import currencyService from "../../services/finance/currencyService";
import Currency from "../../models/finance/Currency";

const DEFAULT_CURRENCIES = [
  { code: "INR", name: "Indian Rupee", symbol: "₹", exchangeRate: 1, isBaseCurrency: true },
  { code: "USD", name: "US Dollar", symbol: "$", exchangeRate: 83.5, isBaseCurrency: false },
  { code: "EUR", name: "Euro", symbol: "€", exchangeRate: 90.2, isBaseCurrency: false },
  { code: "GBP", name: "British Pound", symbol: "£", exchangeRate: 105.8, isBaseCurrency: false },
];

export const getCurrencies = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    let currencies = await currencyService.getCurrencies();

    if (currencies.length === 0) {
      await Currency.insertMany(DEFAULT_CURRENCIES);
      currencies = await currencyService.getCurrencies();
    }

    res.status(200).json({
      success: true,
      data: currencies,
    });
  } catch (error) {
    next(error);
  }
};

export const createCurrency = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const code = String(req.body.code || "").trim().toUpperCase();
    const name = String(req.body.name || req.body.currency || code).trim();
    const exchangeRate = Number(req.body.exchangeRate ?? req.body.rate ?? 1);

    if (!code) {
      res.status(400).json({ success: false, message: "Currency code is required" });
      return;
    }

    const currency = await Currency.findOneAndUpdate(
      { code },
      {
        code,
        name,
        symbol: req.body.symbol || code,
        exchangeRate,
        isBaseCurrency: Boolean(req.body.isBaseCurrency),
      },
      { new: true, upsert: true }
    );

    res.status(201).json({
      success: true,
      data: currency,
    });
  } catch (error) {
    next(error);
  }
};

export const refreshCurrencies = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (req.body?.code) {
      return createCurrency(req, res, next);
    }

    let currencies = await currencyService.getCurrencies();
    if (currencies.length === 0) {
      await Currency.insertMany(DEFAULT_CURRENCIES);
      currencies = await currencyService.getCurrencies();
    } else {
      await Currency.updateMany({}, { $set: { updatedAt: new Date() } });
      currencies = await currencyService.getCurrencies();
    }

    res.status(200).json({
      success: true,
      data: currencies,
    });
  } catch (error) {
    next(error);
  }
};
