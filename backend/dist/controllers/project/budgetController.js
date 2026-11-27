"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const budgetService_1 = __importDefault(require("../../services/project/budgetService"));
class BudgetController {
    async create(req, res, next) {
        try {
            const budget = await budgetService_1.default.createBudget(req.body);
            res.status(201).json({
                success: true,
                data: budget,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getByProject(req, res, next) {
        try {
            const budget = await budgetService_1.default.getBudget(req.params.projectId);
            res.status(200).json({
                success: true,
                data: budget,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getUtilization(req, res, next) {
        try {
            const utilization = await budgetService_1.default.getBudgetUtilization(req.params.projectId);
            res.status(200).json({
                success: true,
                data: utilization,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const budget = await budgetService_1.default.updateBudget(req.params.id, req.body);
            res.status(200).json({
                success: true,
                data: budget,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await budgetService_1.default.deleteBudget(req.params.id);
            res.status(200).json({
                success: true,
                message: "Budget deleted successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new BudgetController();
