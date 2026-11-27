"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dashboardRepository_1 = __importDefault(require("../../repositories/dashboard/dashboardRepository"));
class DashboardService {
    async createDashboard(data) {
        return await dashboardRepository_1.default.create(data);
    }
    async getDashboardById(dashboardId) {
        const dashboard = await dashboardRepository_1.default.findById(dashboardId);
        if (!dashboard) {
            throw new Error("Dashboard not found");
        }
        return dashboard;
    }
    async getTenantDashboards(tenantId) {
        return await dashboardRepository_1.default.findByTenant(tenantId);
    }
    async updateDashboard(dashboardId, data) {
        const dashboard = await dashboardRepository_1.default.update(dashboardId, data);
        if (!dashboard) {
            throw new Error("Dashboard not found");
        }
        return dashboard;
    }
    async deleteDashboard(dashboardId) {
        const dashboard = await dashboardRepository_1.default.delete(dashboardId);
        if (!dashboard) {
            throw new Error("Dashboard not found");
        }
        return dashboard;
    }
}
exports.default = new DashboardService();
