import { Request, Response } from "express";
import inventoryService from "../../services/supplyChain/inventoryService";
import reorderService from "../../services/supplyChain/reorderService";

export const getInventory = async (
  req: Request,
  res: Response
) => {
  const inventory =
    await inventoryService.getInventory();

  res.status(200).json({
    success: true,
    data: inventory,
  });
};

export const createInventoryItem = async (
  req: Request,
  res: Response
) => {
  const item =
    await inventoryService.createItem(
      req.body
    );

  res.status(201).json({
    success: true,
    data: item,
  });
};

export const getReorderSuggestions =
  async (
    req: Request,
    res: Response
  ) => {
    const suggestions =
      await reorderService.generateReorderSuggestions();

    res.status(200).json({
      success: true,
      data: suggestions,
    });
  };