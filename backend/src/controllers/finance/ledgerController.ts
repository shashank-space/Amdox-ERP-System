import { Request, Response } from "express";
import ledgerService from "../../services/finance/ledgerService";

export const getLedgerEntries = async (
  req: Request,
  res: Response
) => {
  const entries =
    await ledgerService.getAllEntries();

  res.status(200).json({
    success: true,
    data: entries,
  });
};

export const createLedgerEntry = async (
  req: Request,
  res: Response
) => {
  const entry =
    await ledgerService.createEntry(
      req.body
    );

  res.status(201).json({
    success: true,
    data: entry,
  });
};