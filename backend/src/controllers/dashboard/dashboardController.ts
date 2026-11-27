import { Response, NextFunction } from "express";
import { AuthRequest } from "../../types/request";
import dashboardService from "../../services/dashboard/dashboardService";

class DashboardController {
  async create(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const dashboard =
        await dashboardService.createDashboard({
          ...req.body,
          tenantId: req.user?.tenantId,
          createdBy: req.user?.userId,
        });

      res.status(201).json({
        success: true,
        message: "Dashboard created successfully",
        data: dashboard,
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const dashboard =
        await dashboardService.getDashboardById(
          req.params.id
        );

      res.status(200).json({
        success: true,
        data: dashboard,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAll(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const dashboards =
        await dashboardService.getTenantDashboards(
          req.user!.tenantId
        );

      res.status(200).json({
        success: true,
        data: dashboards,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const dashboard =
        await dashboardService.updateDashboard(
          req.params.id,
          req.body
        );

      res.status(200).json({
        success: true,
        message: "Dashboard updated successfully",
        data: dashboard,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      await dashboardService.deleteDashboard(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message: "Dashboard deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new DashboardController();