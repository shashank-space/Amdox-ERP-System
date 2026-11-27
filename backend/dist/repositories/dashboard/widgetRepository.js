"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Widget_1 = __importDefault(require("../../models/dashboard/Widget"));
class WidgetRepository {
    async create(data) {
        return await Widget_1.default.create(data);
    }
    async findById(id) {
        return await Widget_1.default.findById(id);
    }
    async findByDashboard(dashboardId) {
        return await Widget_1.default.find({
            dashboardId,
        });
    }
    async update(id, data) {
        return await Widget_1.default.findByIdAndUpdate(id, data, { new: true });
    }
    async delete(id) {
        return await Widget_1.default.findByIdAndDelete(id);
    }
}
exports.default = new WidgetRepository();
