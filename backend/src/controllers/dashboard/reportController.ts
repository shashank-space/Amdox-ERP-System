import { Response, NextFunction } from "express";
import { AuthRequest } from "../../types/request";
import reportService from "../../services/dashboard/reportService";

class ReportController {
  async create(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const report =
        await reportService.createReport({
          ...req.body,
          tenantId: req.user?.tenantId,
          generatedBy: req.user?.userId,
        });

      res.status(201).json({
        success: true,
        message: "Report created successfully",
        data: report,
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
      const report =
        await reportService.getReportById(
          req.params.id
        );

      res.status(200).json({
        success: true,
        data: report,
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
      const reports =
        await reportService.getTenantReports(
          req.user!.tenantId
        );

      res.status(200).json({
        success: true,
        data: reports,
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
      const report =
        await reportService.updateReport(
          req.params.id,
          req.body
        );

      res.status(200).json({
        success: true,
        message: "Report updated successfully",
        data: report,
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
      await reportService.deleteReport(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message: "Report deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new ReportController();