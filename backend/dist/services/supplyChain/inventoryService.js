"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const inventoryRepository_1 = __importDefault(require("../../repositories/supplyChain/inventoryRepository"));
class InventoryService {
    async getInventory() {
        return inventoryRepository_1.default.findAll();
    }
    async createItem(data) {
        return inventoryRepository_1.default.create(data);
    }
    async updateItem(id, data) {
        return inventoryRepository_1.default.update(id, data);
    }
    async getLowStockItems() {
        return inventoryRepository_1.default.getLowStockItems();
    }
}
exports.default = new InventoryService();
