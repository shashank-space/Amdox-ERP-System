"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ledgerRepository_1 = __importDefault(require("../../repositories/finance/ledgerRepository"));
class LedgerService {
    async getAllEntries() {
        return ledgerRepository_1.default.findAll();
    }
    async getEntryById(id) {
        return ledgerRepository_1.default.findById(id);
    }
    async createEntry(data) {
        return ledgerRepository_1.default.create(data);
    }
    async deleteEntry(id) {
        return ledgerRepository_1.default.delete(id);
    }
}
exports.default = new LedgerService();
