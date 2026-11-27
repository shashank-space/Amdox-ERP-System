import mongoose from "mongoose";

import Inventory from "../../models/supplyChain/Inventory";

import { BaseRepository } from "../baseRepository";

class InventoryRepository extends BaseRepository<any> {
  constructor() {
    super(Inventory);
  }

  /* =======================================================
     LOW STOCK ITEMS BY TENANT
  ======================================================= */

  async getLowStockItems(tenantId: string) {
    if (!tenantId) {
      return [];
    }

    if (!mongoose.Types.ObjectId.isValid(tenantId)) {
      return [];
    }

    const tenantObjectId =
      new mongoose.Types.ObjectId(tenantId);

    return Inventory.find({
      tenantId: tenantObjectId,

      $expr: {
        $lte: [
          "$quantity",
          "$reorderLevel",
        ],
      },
    }).sort({
      createdAt: -1,
    });
  }
}

export default new InventoryRepository();