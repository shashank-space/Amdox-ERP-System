"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const paymentRepository_1 = __importDefault(require("../../repositories/finance/paymentRepository"));
class APService {
    async getPayments() {
        return paymentRepository_1.default.findAll();
    }
    async createPayment(data) {
        return paymentRepository_1.default.create(data);
    }
    async getPayment(id) {
        return paymentRepository_1.default.findById(id);
    }
}
exports.default = new APService();
