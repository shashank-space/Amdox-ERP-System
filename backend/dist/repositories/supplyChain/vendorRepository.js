"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Vendor_1 = __importDefault(require("../../models/supplyChain/Vendor"));
const baseRepository_1 = require("../baseRepository");
class VendorRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(Vendor_1.default);
    }
    async getActiveVendors() {
        return Vendor_1.default.find({
            status: "ACTIVE",
        });
    }
}
exports.default = new VendorRepository();
