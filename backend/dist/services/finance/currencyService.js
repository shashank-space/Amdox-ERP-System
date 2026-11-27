"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Currency_1 = __importDefault(require("../../models/finance/Currency"));
class CurrencyService {
    async getCurrencies() {
        return Currency_1.default.find();
    }
    async createCurrency(data) {
        return Currency_1.default.create(data);
    }
    async convert(amount, fromRate, toRate) {
        const baseAmount = amount / fromRate;
        return baseAmount * toRate;
    }
}
exports.default = new CurrencyService();
