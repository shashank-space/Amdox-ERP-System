import {
  Request,
  Response,
  NextFunction,
} from "express";

import dashboardService from "../../services/dashboard/dashboardService";

class DashboardController {
  async create(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const tenantId =
        req.user?.tenantId;

      const userId =
        req.user?.userId;

      if (!tenantId) {
        res.status(401).json({
          success: false,
          message:
            "Tenant ID is missing",
        });

        return;
      }

      if (!userId) {
        res.status(401).json({
          success: false,
          message:
            "User ID is missing",
        });

        return;
      }

      const dashboard =
        await dashboardService.createDashboard(
          {
            ...req.body,
            tenantId,
            createdBy: userId,
          }
        );

      res.status(201).json({
        success: true,
        message:
          "Dashboard created successfully",
        data: dashboard,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOverview(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const tenantId =
        req.user?.tenantId;

      if (!tenantId) {
        res.status(401).json({
          success: false,
          message:
            "Tenant ID is missing",
        });

        return;
      }

      const overview =
        await dashboardService.getDashboardOverview(
          tenantId
        );

      res.status(200).json({
        success: true,
        data: overview,
      });
    } catch (error) {
      next(error);
    }
  }

  async getById(
    req: Request,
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
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const tenantId =
        req.user?.tenantId;

      if (!tenantId) {
        res.status(401).json({
          success: false,
          message:
            "Tenant ID is missing",
        });

        return;
      }

      const dashboards =
        await dashboardService.getTenantDashboards(
          tenantId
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
    req: Request,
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
        message:
          "Dashboard updated successfully",
        data: dashboard,
      });
    } catch (error) {
      next(error);
    }
  }

  async delete(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const dashboard =
        await dashboardService.deleteDashboard(
          req.params.id
        );

      res.status(200).json({
        success: true,
        message:
          "Dashboard deleted successfully",
        data: dashboard,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new DashboardController();