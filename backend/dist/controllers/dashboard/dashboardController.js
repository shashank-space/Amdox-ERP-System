"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dashboardService_1 = __importDefault(require("../../services/dashboard/dashboardService"));
class DashboardController {
    async create(req, res, next) {
        try {
            const dashboard = await dashboardService_1.default.createDashboard({
                ...req.body,
                tenantId: req.user?.tenantId,
                createdBy: req.user?.userId,
            });
            res.status(201).json({
                success: true,
                message: "Dashboard created successfully",
                data: dashboard,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const dashboard = await dashboardService_1.default.getDashboardById(req.params.id);
            res.status(200).json({
                success: true,
                data: dashboard,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const dashboards = await dashboardService_1.default.getTenantDashboards(req.user.tenantId);
            res.status(200).json({
                success: true,
                data: dashboards,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const dashboard = await dashboardService_1.default.updateDashboard(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: "Dashboard updated successfully",
                data: dashboard,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await dashboardService_1.default.deleteDashboard(req.params.id);
            res.status(200).json({
                success: true,
                message: "Dashboard deleted successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new DashboardController();
