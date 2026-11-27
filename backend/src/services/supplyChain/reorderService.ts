import inventoryRepository from "../../repositories/supplyChain/inventoryRepository";

class ReorderService {
  /* =======================================================
     GENERATE REORDER SUGGESTIONS
  ======================================================= */

  async generateReorderSuggestions(
    tenantId: string
  ) {
    if (!tenantId) {
      return [];
    }

    const items =
      await inventoryRepository.getLowStockItems(
        tenantId
      );

    return items.map((item: any) => ({
      _id: item._id,

      sku: item.sku,

      itemName: item.itemName,

      currentStock: Number(
        item.quantity || 0
      ),

      reorderLevel: Number(
        item.reorderLevel || 0
      ),

      suggestedOrder:
        Number(item.reorderLevel || 0) * 2,

      unitCost: Number(
        item.unitCost || 0
      ),

      inventoryValue:
        Number(item.quantity || 0) *
        Number(item.unitCost || 0),
    }));
  }
}

export default new ReorderService();