import inventoryRepository from "../../repositories/supplyChain/inventoryRepository";

class InventoryService {
  async getInventory() {
    return inventoryRepository.findAll();
  }

  async createItem(data: any) {
    return inventoryRepository.create(data);
  }

  async updateItem(
    id: string,
    data: any
  ) {
    return inventoryRepository.update(id, data);
  }

  async getLowStockItems() {
    return inventoryRepository.getLowStockItems();
  }
}

export default new InventoryService();