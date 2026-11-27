"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const poRepository_1 = __importDefault(require("../../repositories/supplyChain/poRepository"));
class POService {
    async getAllPOs() {
        return poRepository_1.default.findAll();
    }
    async getPOById(id) {
        return poRepository_1.default.findById(id);
    }
    async createPO(data) {
        return poRepository_1.default.create(data);
    }
    async updatePO(id, data) {
        return poRepository_1.default.update(id, data);
    }
    async deletePO(id) {
        return poRepository_1.default.delete(id);
    }
}
exports.default = new POService();
