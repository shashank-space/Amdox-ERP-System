"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Dashboard_1 = __importDefault(require("../../models/dashboard/Dashboard"));
class DashboardRepository {
    async create(data) {
        return await Dashboard_1.default.create(data);
    }
    async findById(id) {
        return await Dashboard_1.default.findById(id)
            .populate("widgets")
            .populate("createdBy");
    }
    async findByTenant(tenantId) {
        return await Dashboard_1.default.find({
            tenantId,
        }).populate("widgets");
    }
    async update(id, data) {
        return await Dashboard_1.default.findByIdAndUpdate(id, data, { new: true });
    }
    async delete(id) {
        return await Dashboard_1.default.findByIdAndDelete(id);
    }
}
exports.default = new DashboardRepository();
