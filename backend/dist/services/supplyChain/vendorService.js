"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const vendorRepository_1 = __importDefault(require("../../repositories/supplyChain/vendorRepository"));
class VendorService {
    async getVendors() {
        return vendorRepository_1.default.findAll();
    }
    async createVendor(data) {
        return vendorRepository_1.default.create(data);
    }
    async getActiveVendors() {
        return vendorRepository_1.default.getActiveVendors();
    }
}
exports.default = new VendorService();
