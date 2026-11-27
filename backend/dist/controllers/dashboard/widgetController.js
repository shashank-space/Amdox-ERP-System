"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const widgetService_1 = __importDefault(require("../../services/dashboard/widgetService"));
class WidgetController {
    async create(req, res, next) {
        try {
            const widget = await widgetService_1.default.createWidget({
                ...req.body,
                tenantId: req.user?.tenantId,
            });
            res.status(201).json({
                success: true,
                message: "Widget created successfully",
                data: widget,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const widget = await widgetService_1.default.getWidgetById(req.params.id);
            res.status(200).json({
                success: true,
                data: widget,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getByDashboard(req, res, next) {
        try {
            const widgets = await widgetService_1.default.getDashboardWidgets(req.params.dashboardId);
            res.status(200).json({
                success: true,
                data: widgets,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const widget = await widgetService_1.default.updateWidget(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: "Widget updated successfully",
                data: widget,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await widgetService_1.default.deleteWidget(req.params.id);
            res.status(200).json({
                success: true,
                message: "Widget deleted successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new WidgetController();
