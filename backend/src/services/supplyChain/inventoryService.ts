import Inventory from "../../models/supplyChain/Inventory";

/* =========================================================
   TYPES
========================================================= */

interface InventoryInput {
  sku: string;
  itemName: string;
  quantity?: number;
  reorderLevel?: number;
  unitCost?: number;
  tenantId?: string;
}

/* =========================================================
   INVENTORY SERVICE
========================================================= */

class InventoryService {
  /* =======================================================
     GET INVENTORY BY TENANT
  ======================================================= */

  async getInventory(tenantId: string) {
    return await Inventory.find({
      tenantId,
    }).sort({
      createdAt: -1,
    });
  }

  /* =======================================================
     CREATE INVENTORY ITEM
  ======================================================= */

  async createItem(data: InventoryInput) {
    if (!data.tenantId) {
      throw new Error(
        "Tenant ID is required to create inventory item"
      );
    }

    const item = await Inventory.create({
      sku: data.sku,
      itemName: data.itemName,
      quantity: data.quantity ?? 0,
      reorderLevel: data.reorderLevel ?? 10,
      unitCost: data.unitCost ?? 0,
      tenantId: data.tenantId,
    });

    return item;
  }

  /* =======================================================
     GET SINGLE ITEM
  ======================================================= */

  async getItemById(
    id: string,
    tenantId: string
  ) {
    return await Inventory.findOne({
      _id: id,
      tenantId,
    });
  }

  /* =======================================================
     UPDATE ITEM
  ======================================================= */

  async updateItem(
    id: string,
    data: Partial<InventoryInput>,
    tenantId: string
  ) {
    /*
     * Never allow the frontend to change tenantId.
     */

    const updateData = {
      ...data,
    };

    delete updateData.tenantId;

    const updatedItem =
      await Inventory.findOneAndUpdate(
        {
          _id: id,
          tenantId,
        },
        {
          $set: updateData,
        },
        {
          new: true,
          runValidators: true,
        }
      );

    return updatedItem;
  }

  /* =======================================================
     DELETE ITEM
  ======================================================= */

  async deleteItem(
    id: string,
    tenantId: string
  ) {
    return await Inventory.findOneAndDelete({
      _id: id,
      tenantId,
    });
  }

  /* =======================================================
     LOW STOCK ITEMS
  ======================================================= */

  async getLowStockItems(
    tenantId: string
  ) {
    const items = await Inventory.find({
      tenantId,
    });

    return items.filter(
      (item) =>
        Number(item.quantity) <=
        Number(item.reorderLevel)
    );
  }

  /* =======================================================
     INVENTORY SUMMARY
  ======================================================= */

  async getInventorySummary(
    tenantId: string
  ) {
    const inventory =
      await Inventory.find({
        tenantId,
      });

    const totalItems =
      inventory.length;

    const totalStock =
      inventory.reduce(
        (sum, item) =>
          sum +
          Number(item.quantity || 0),
        0
      );

    const lowStockItems =
      inventory.filter(
        (item) =>
          Number(item.quantity || 0) <=
          Number(item.reorderLevel || 0)
      ).length;

    const outOfStockItems =
      inventory.filter(
        (item) =>
          Number(item.quantity || 0) === 0
      ).length;

    const inventoryValue =
      inventory.reduce(
        (sum, item) =>
          sum +
          Number(item.quantity || 0) *
            Number(item.unitCost || 0),
        0
      );

    return {
      totalItems,
      totalStock,
      lowStockItems,
      outOfStockItems,
      inventoryValue,
    };
  }
}

/* =========================================================
   EXPORT SINGLE INSTANCE
========================================================= */

export default new InventoryService();