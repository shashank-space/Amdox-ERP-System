import inventoryRepository from "../../repositories/supplyChain/inventoryRepository";

class ReorderService {
  async generateReorderSuggestions() {
    const items =
      await inventoryRepository.getLowStockItems();

    return items.map((item: any) => ({
      sku: item.sku,
      itemName: item.itemName,
      currentStock: item.quantity,
      reorderLevel: item.reorderLevel,
      suggestedOrder:
        item.reorderLevel * 2,
    }));
  }
}

export default new ReorderService();