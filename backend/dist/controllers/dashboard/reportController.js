"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const reportService_1 = __importDefault(require("../../services/dashboard/reportService"));
class ReportController {
    async create(req, res, next) {
        try {
            const report = await reportService_1.default.createReport({
                ...req.body,
                tenantId: req.user?.tenantId,
                generatedBy: req.user?.userId,
            });
            res.status(201).json({
                success: true,
                message: "Report created successfully",
                data: report,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const report = await reportService_1.default.getReportById(req.params.id);
            res.status(200).json({
                success: true,
                data: report,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const reports = await reportService_1.default.getTenantReports(req.user.tenantId);
            res.status(200).json({
                success: true,
                data: reports,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const report = await reportService_1.default.updateReport(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: "Report updated successfully",
                data: report,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await reportService_1.default.deleteReport(req.params.id);
            res.status(200).json({
                success: true,
                message: "Report deleted successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new ReportController();
