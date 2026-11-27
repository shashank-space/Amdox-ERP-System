"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const invoiceRepository_1 = __importDefault(require("../../repositories/finance/invoiceRepository"));
class ARService {
    async getInvoices() {
        return invoiceRepository_1.default.findAll();
    }
    async getInvoice(id) {
        return invoiceRepository_1.default.findById(id);
    }
    async createInvoice(data) {
        return invoiceRepository_1.default.create(data);
    }
    async getOverdueInvoices() {
        return invoiceRepository_1.default.findOverdueInvoices();
    }
}
exports.default = new ARService();
