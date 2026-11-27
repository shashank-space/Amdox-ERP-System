"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const budgetRepository_1 = __importDefault(require("../../repositories/project/budgetRepository"));
const projectRepository_1 = __importDefault(require("../../repositories/project/projectRepository"));
class BudgetService {
    async createBudget(data) {
        const project = await projectRepository_1.default.findById(data.projectId.toString());
        if (!project) {
            throw new Error("Project not found");
        }
        const existingBudget = await budgetRepository_1.default.findByProject(data.projectId.toString());
        if (existingBudget) {
            throw new Error("Budget already exists for this project");
        }
        return await budgetRepository_1.default.create(data);
    }
    async getBudget(projectId) {
        return await budgetRepository_1.default.findByProject(projectId);
    }
    async updateBudget(budgetId, data) {
        const budget = await budgetRepository_1.default.update(budgetId, data);
        if (!budget) {
            throw new Error("Budget not found");
        }
        return budget;
    }
    async getBudgetUtilization(projectId) {
        const budget = await budgetRepository_1.default.findByProject(projectId);
        if (!budget) {
            throw new Error("Budget not found");
        }
        const utilization = (budget.actualCost / budget.plannedBudget) * 100;
        return {
            plannedBudget: budget.plannedBudget,
            actualCost: budget.actualCost,
            utilizationPercentage: Number(utilization.toFixed(2)),
        };
    }
    async deleteBudget(budgetId) {
        const budget = await budgetRepository_1.default.delete(budgetId);
        if (!budget) {
            throw new Error("Budget not found");
        }
        return budget;
    }
}
exports.default = new BudgetService();
