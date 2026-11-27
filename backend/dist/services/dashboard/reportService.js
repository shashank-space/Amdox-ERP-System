"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const reportRepository_1 = __importDefault(require("../../repositories/dashboard/reportRepository"));
class ReportService {
    async createReport(data) {
        return await reportRepository_1.default.create(data);
    }
    async getReportById(reportId) {
        const report = await reportRepository_1.default.findById(reportId);
        if (!report) {
            throw new Error("Report not found");
        }
        return report;
    }
    async getTenantReports(tenantId) {
        return await reportRepository_1.default.findByTenant(tenantId);
    }
    async updateReport(reportId, data) {
        const report = await reportRepository_1.default.update(reportId, data);
        if (!report) {
            throw new Error("Report not found");
        }
        return report;
    }
    async updateReportStatus(reportId, status) {
        const report = await reportRepository_1.default.updateStatus(reportId, status);
        if (!report) {
            throw new Error("Report not found");
        }
        return report;
    }
    async deleteReport(reportId) {
        const report = await reportRepository_1.default.delete(reportId);
        if (!report) {
            throw new Error("Report not found");
        }
        return report;
    }
}
exports.default = new ReportService();
