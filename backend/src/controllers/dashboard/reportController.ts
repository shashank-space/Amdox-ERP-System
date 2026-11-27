import {
  Request,
  Response,
  NextFunction,
} from "express";

import reportService from "../../services/dashboard/reportService";

class ReportController {
  /* ============================================================
     CREATE
  ============================================================ */

  async create(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
        return;
      }

      if (!req.user.tenantId) {
        res.status(400).json({
          success: false,
          message:
            "Tenant ID is missing",
        });
        return;
      }

      if (!req.user.userId) {
        res.status(400).json({
          success: false,
          message:
            "User ID is missing",
        });
        return;
      }

      const report =
        await reportService.createReport({
          ...req.body,

          tenantId:
            req.user.tenantId,

          generatedBy:
            req.user.userId,
        });

      res.status(201).json({
        success: true,
        message:
          "Report created successfully",
        data: report,
      });
    } catch (error) {
      console.error(
        "Report creation error:",
        error
      );

      next(error);
    }
  }

  /* ============================================================
     GENERATE
  ============================================================ */

  async generate(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
        return;
      }

      if (!req.user.tenantId) {
        res.status(400).json({
          success: false,
          message:
            "Tenant ID is missing from authentication token",
        });
        return;
      }

      if (!req.user.userId) {
        res.status(400).json({
          success: false,
          message:
            "User ID is missing from authentication token",
        });
        return;
      }

      const {
        reportType,
        fromDate,
        toDate,
        description,
      } = req.body;

      if (!reportType) {
        res.status(400).json({
          success: false,
          message:
            "Report type is required",
        });
        return;
      }

      if (!fromDate) {
        res.status(400).json({
          success: false,
          message:
            "From date is required",
        });
        return;
      }

      if (!toDate) {
        res.status(400).json({
          success: false,
          message:
            "To date is required",
        });
        return;
      }

      if (
        new Date(fromDate) >
        new Date(toDate)
      ) {
        res.status(400).json({
          success: false,
          message:
            "From date cannot be later than To date",
        });
        return;
      }

      const report =
        await reportService.generateReport({
          reportType:
            String(reportType),

          fromDate:
            String(fromDate),

          toDate:
            String(toDate),

          tenantId:
            req.user.tenantId,

          generatedBy:
            req.user.userId,

          description:
            description
              ? String(description)
              : "",
        });

      res.status(200).json({
        success: true,
        message:
          "Report generated successfully",
        data: report,
      });
    } catch (error) {
      console.error(
        "Report generation error:",
        error
      );

      next(error);
    }
  }

  /* ============================================================
     GET ONE
  ============================================================ */

  async getById(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user?.tenantId) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
        return;
      }

      const report =
        await reportService.getReportById(
          req.params.id,
          req.user.tenantId
        );

      res.status(200).json({
        success: true,
        data: report,
      });
    } catch (error) {
      next(error);
    }
  }

  /* ============================================================
     GET ALL
  ============================================================ */

  async getAll(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user?.tenantId) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
        return;
      }

      const reports =
        await reportService.getTenantReports(
          req.user.tenantId
        );

      res.status(200).json({
        success: true,
        data: reports,
      });
    } catch (error) {
      next(error);
    }
  }

  /* ============================================================
     UPDATE
  ============================================================ */

  async update(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user?.tenantId) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
        return;
      }

      const report =
        await reportService.updateReport(
          req.params.id,
          req.body,
          req.user.tenantId
        );

      res.status(200).json({
        success: true,
        message:
          "Report updated successfully",
        data: report,
      });
    } catch (error) {
      console.error(
        "Report update error:",
        error
      );

      next(error);
    }
  }

  /* ============================================================
     DELETE
  ============================================================ */

  async delete(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.user?.tenantId) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
        return;
      }

      await reportService.deleteReport(
        req.params.id,
        req.user.tenantId
      );

      res.status(200).json({
        success: true,
        message:
          "Report deleted successfully",
      });
    } catch (error) {
      console.error(
        "Report deletion error:",
        error
      );

      next(error);
    }
  }
}

export default new ReportController();