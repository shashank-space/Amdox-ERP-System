import Inventory from "../../models/supplyChain/Inventory";
import { BaseRepository } from "../baseRepository";

class InventoryRepository extends BaseRepository<any> {
  constructor() {
    super(Inventory);
  }

  async getLowStockItems() {
    return Inventory.find({
      $expr: {
        $lte: [
          "$quantity",
          "$reorderLevel",
        ],
      },
    });
  }
}

export default new InventoryRepository();