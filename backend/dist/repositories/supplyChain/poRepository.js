"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const PurchaseOrder_1 = __importDefault(require("../../models/supplyChain/PurchaseOrder"));
const baseRepository_1 = require("../baseRepository");
class PORepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(PurchaseOrder_1.default);
    }
    async findByVendor(vendorId) {
        return PurchaseOrder_1.default.find({ vendorId });
    }
}
exports.default = new PORepository();
