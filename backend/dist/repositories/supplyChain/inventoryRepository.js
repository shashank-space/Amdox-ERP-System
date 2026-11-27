"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Inventory_1 = __importDefault(require("../../models/supplyChain/Inventory"));
const baseRepository_1 = require("../baseRepository");
class InventoryRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(Inventory_1.default);
    }
    async getLowStockItems() {
        return Inventory_1.default.find({
            $expr: {
                $lte: [
                    "$quantity",
                    "$reorderLevel",
                ],
            },
        });
    }
}
exports.default = new InventoryRepository();
