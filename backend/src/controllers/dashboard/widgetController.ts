import { Response, NextFunction } from "express";
import { AuthRequest } from "../../types/request";
import widgetService from "../../services/dashboard/widgetService";

class WidgetController {
  async create(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const widget =
        await widgetService.createWidget({
          ...req.body,
          tenantId: req.user?.tenantId,
        });

      res.status(201).json({
        success: true,
        message: "Widget created successfully",
        data: widget,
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
      const widget =
        await widgetService.getWidgetById(
          req.params.id
        );

      res.status(200).json({
        success: true,
        data: widget,
      });
    } catch (error) {
      next(error);
    }
  }

  async getByDashboard(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const widgets =
        await widgetService.getDashboardWidgets(
          req.params.dashboardId
        );

      res.status(200).json({
        success: true,
        data: widgets,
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
      const widget =
        await widgetService.updateWidget(
          req.params.id,
          req.body
        );

      res.status(200).json({
        success: true,
        message: "Widget updated successfully",
        data: widget,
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
      await widgetService.deleteWidget(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message: "Widget deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new WidgetController();