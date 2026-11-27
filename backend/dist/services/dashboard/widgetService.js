"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const widgetRepository_1 = __importDefault(require("../../repositories/dashboard/widgetRepository"));
const dashboardRepository_1 = __importDefault(require("../../repositories/dashboard/dashboardRepository"));
class WidgetService {
    async createWidget(data) {
        const dashboard = await dashboardRepository_1.default.findById(data.dashboardId.toString());
        if (!dashboard) {
            throw new Error("Dashboard not found");
        }
        return await widgetRepository_1.default.create(data);
    }
    async getWidgetById(widgetId) {
        const widget = await widgetRepository_1.default.findById(widgetId);
        if (!widget) {
            throw new Error("Widget not found");
        }
        return widget;
    }
    async getDashboardWidgets(dashboardId) {
        return await widgetRepository_1.default.findByDashboard(dashboardId);
    }
    async updateWidget(widgetId, data) {
        const widget = await widgetRepository_1.default.update(widgetId, data);
        if (!widget) {
            throw new Error("Widget not found");
        }
        return widget;
    }
    async deleteWidget(widgetId) {
        const widget = await widgetRepository_1.default.delete(widgetId);
        if (!widget) {
            throw new Error("Widget not found");
        }
        return widget;
    }
}
exports.default = new WidgetService();
