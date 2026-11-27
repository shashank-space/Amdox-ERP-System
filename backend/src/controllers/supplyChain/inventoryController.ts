import { Request, Response } from "express";

import inventoryService from "../../services/supplyChain/inventoryService";
import reorderService from "../../services/supplyChain/reorderService";

/* =========================================================
   GET INVENTORY
========================================================= */

export const getInventory = async (
  req: Request,
  res: Response
) => {
  try {
    console.log(
      "================================================="
    );
    console.log("GET INVENTORY");

    const authUser = res.locals.authUser;

    console.log(
      "INVENTORY AUTH USER:",
      authUser
    );

    if (!authUser) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const tenantId = authUser.tenantId;

    console.log(
      "INVENTORY TENANT ID:",
      tenantId
    );

    if (!tenantId) {
      return res.status(400).json({
        success: false,
        message: "Tenant ID is missing",
      });
    }

    const inventory =
      await inventoryService.getInventory(
        tenantId
      );

    console.log(
      "GET INVENTORY - COUNT:",
      inventory.length
    );

    console.log(
      "================================================="
    );

    return res.status(200).json({
      success: true,
      data: inventory,
    });
  } catch (error) {
    console.error(
      "Inventory fetch error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to load inventory",
    });
  }
};

/* =========================================================
   CREATE INVENTORY ITEM
========================================================= */

export const createInventoryItem = async (
  req: Request,
  res: Response
) => {
  try {
    console.log(
      "================================================="
    );
    console.log("CREATE INVENTORY ITEM");

    const authUser = res.locals.authUser;

    console.log(
      "INVENTORY AUTH USER:",
      authUser
    );

    if (!authUser) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const tenantId = authUser.tenantId;

    console.log(
      "INVENTORY CREATE TENANT ID:",
      tenantId
    );

    if (!tenantId) {
      return res.status(400).json({
        success: false,
        message: "Tenant ID is missing",
      });
    }

    /*
     * Tenant ID comes ONLY from authenticated user.
     * Do not trust tenantId from req.body.
     */

    const item =
      await inventoryService.createItem({
        ...req.body,
        tenantId,
      });

    console.log(
      "INVENTORY CREATED:",
      item
    );

    console.log(
      "================================================="
    );

    return res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    console.error(
      "Inventory create error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to create inventory item",
    });
  }
};

/* =========================================================
   GET REORDER SUGGESTIONS
========================================================= */

export const getReorderSuggestions =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      console.log(
        "================================================="
      );

      console.log(
        "GET INVENTORY REORDER SUGGESTIONS"
      );

      const authUser =
        res.locals.authUser;

      console.log(
        "REORDER AUTH USER:",
        authUser
      );

      if (!authUser) {
        return res.status(401).json({
          success: false,
          message: "Authentication required",
        });
      }

      const tenantId =
        authUser.tenantId;

      console.log(
        "REORDER TENANT ID:",
        tenantId
      );

      if (!tenantId) {
        return res.status(400).json({
          success: false,
          message: "Tenant ID is missing",
        });
      }

      /*
       * IMPORTANT:
       * Pass tenantId to reorder service.
       */

      const suggestions =
        await reorderService.generateReorderSuggestions(
          tenantId
        );

      console.log(
        "REORDER SUGGESTIONS COUNT:",
        suggestions.length
      );

      console.log(
        "================================================="
      );

      return res.status(200).json({
        success: true,
        data: suggestions,
      });
    } catch (error) {
      console.error(
        "Reorder suggestion error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to generate reorder suggestions",
      });
    }
  };

/* =========================================================
   UPDATE INVENTORY ITEM
========================================================= */

export const updateInventoryItem = async (
  req: Request,
  res: Response
) => {
  try {
    console.log(
      "================================================="
    );

    console.log(
      "UPDATE INVENTORY ITEM"
    );

    const authUser = res.locals.authUser;

    console.log(
      "UPDATE INVENTORY AUTH USER:",
      authUser
    );

    if (!authUser) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const tenantId = authUser.tenantId;

    console.log(
      "UPDATE INVENTORY TENANT ID:",
      tenantId
    );

    if (!tenantId) {
      return res.status(400).json({
        success: false,
        message: "Tenant ID is missing",
      });
    }

    const item =
      await inventoryService.updateItem(
        req.params.id,
        req.body,
        tenantId
      );

    if (!item) {
      return res.status(404).json({
        success: false,
        message:
          "Inventory item not found",
      });
    }

    console.log(
      "INVENTORY ITEM UPDATED:",
      item._id
    );

    console.log(
      "================================================="
    );

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    console.error(
      "Inventory update error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to update inventory item",
    });
  }
};

/* =========================================================
   DELETE INVENTORY ITEM
========================================================= */

export const deleteInventoryItem = async (
  req: Request,
  res: Response
) => {
  try {
    console.log(
      "================================================="
    );

    console.log(
      "DELETE INVENTORY ITEM"
    );

    const authUser = res.locals.authUser;

    console.log(
      "DELETE INVENTORY AUTH USER:",
      authUser
    );

    if (!authUser) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const tenantId = authUser.tenantId;

    console.log(
      "DELETE INVENTORY TENANT ID:",
      tenantId
    );

    if (!tenantId) {
      return res.status(400).json({
        success: false,
        message: "Tenant ID is missing",
      });
    }

    const deletedItem =
      await inventoryService.deleteItem(
        req.params.id,
        tenantId
      );

    if (!deletedItem) {
      return res.status(404).json({
        success: false,
        message:
          "Inventory item not found",
      });
    }

    console.log(
      "INVENTORY ITEM DELETED:",
      deletedItem._id
    );

    console.log(
      "================================================="
    );

    return res.status(200).json({
      success: true,
      message: "Item deleted",
    });
  } catch (error) {
    console.error(
      "Inventory delete error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to delete inventory item",
    });
  }
};