"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const tenantRepository_1 = __importDefault(require("../repositories/tenantRepository"));
class TenantService {
    async getAllTenants() {
        return tenantRepository_1.default.findAll();
    }
    async getTenantById(id) {
        return tenantRepository_1.default.findById(id);
    }
    async createTenant(data) {
        return tenantRepository_1.default.create(data);
    }
    async updateTenant(id, data) {
        return tenantRepository_1.default.update(id, data);
    }
    async deleteTenant(id) {
        return tenantRepository_1.default.delete(id);
    }
}
exports.default = new TenantService();
