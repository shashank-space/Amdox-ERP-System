import { Request, Response, NextFunction } from "express";
import budgetService from "../../services/project/budgetService";

class BudgetController {
  async create(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const budget =
        await budgetService.createBudget(
          req.body
        );

      res.status(201).json({
        success: true,
        data: budget,
      });
    } catch (error) {
      next(error);
    }
  }

  async getByProject(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const budget =
        await budgetService.getBudget(
          req.params.projectId
        );

      res.status(200).json({
        success: true,
        data: budget,
      });
    } catch (error) {
      next(error);
    }
  }

  async getUtilization(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const utilization =
        await budgetService.getBudgetUtilization(
          req.params.projectId
        );

      res.status(200).json({
        success: true,
        data: utilization,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const budget =
        await budgetService.updateBudget(
          req.params.id,
          req.body
        );

      res.status(200).json({
        success: true,
        data: budget,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      await budgetService.deleteBudget(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message: "Budget deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new BudgetController();