import { Request, Response } from "express";
import poService from "../../services/supplyChain/poService";

export const getPOs = async (
  req: Request,
  res: Response
) => {
  const pos = await poService.getAllPOs();

  res.status(200).json({
    success: true,
    data: pos,
  });
};

export const createPO = async (
  req: Request,
  res: Response
) => {
  const po = await poService.createPO(
    req.body
  );

  res.status(201).json({
    success: true,
    data: po,
  });
};