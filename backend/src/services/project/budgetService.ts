import { IBudget } from "../../models/project/Budget";
import budgetRepository from "../../repositories/project/budgetRepository";
import projectRepository from "../../repositories/project/projectRepository";

class BudgetService {
  async createBudget(data: Partial<IBudget>) {
    const project = await projectRepository.findById(
      data.projectId!.toString()
    );

    if (!project) {
      throw new Error("Project not found");
    }

    const existingBudget =
      await budgetRepository.findByProject(
        data.projectId!.toString()
      );

    if (existingBudget) {
      throw new Error(
        "Budget already exists for this project"
      );
    }

    return await budgetRepository.create(data);
  }

  async getBudget(projectId: string) {
    return await budgetRepository.findByProject(projectId);
  }

  async updateBudget(
    budgetId: string,
    data: Partial<IBudget>
  ) {
    const budget = await budgetRepository.update(
      budgetId,
      data
    );

    if (!budget) {
      throw new Error("Budget not found");
    }

    return budget;
  }

  async getBudgetUtilization(projectId: string) {
    const budget =
      await budgetRepository.findByProject(projectId);

    if (!budget) {
      throw new Error("Budget not found");
    }

    const utilization =
      (budget.actualCost / budget.plannedBudget) * 100;

    return {
      plannedBudget: budget.plannedBudget,
      actualCost: budget.actualCost,
      utilizationPercentage: Number(
        utilization.toFixed(2)
      ),
    };
  }

  async deleteBudget(budgetId: string) {
    const budget = await budgetRepository.delete(
      budgetId
    );

    if (!budget) {
      throw new Error("Budget not found");
    }

    return budget;
  }
}

export default new BudgetService();