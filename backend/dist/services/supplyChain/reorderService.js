"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const inventoryRepository_1 = __importDefault(require("../../repositories/supplyChain/inventoryRepository"));
class ReorderService {
    async generateReorderSuggestions() {
        const items = await inventoryRepository_1.default.getLowStockItems();
        return items.map((item) => ({
            sku: item.sku,
            itemName: item.itemName,
            currentStock: item.quantity,
            reorderLevel: item.reorderLevel,
            suggestedOrder: item.reorderLevel * 2,
        }));
    }
}
exports.default = new ReorderService();
