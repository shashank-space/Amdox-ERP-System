"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Report_1 = __importDefault(require("../../models/dashboard/Report"));
class ReportRepository {
    async create(data) {
        return await Report_1.default.create(data);
    }
    async findById(id) {
        return await Report_1.default.findById(id);
    }
    async findByTenant(tenantId) {
        return await Report_1.default.find({
            tenantId,
        }).sort({
            createdAt: -1,
        });
    }
    async update(id, data) {
        return await Report_1.default.findByIdAndUpdate(id, data, { new: true });
    }
    async updateStatus(id, status) {
        return await Report_1.default.findByIdAndUpdate(id, { status }, { new: true });
    }
    async delete(id) {
        return await Report_1.default.findByIdAndDelete(id);
    }
}
exports.default = new ReportRepository();
