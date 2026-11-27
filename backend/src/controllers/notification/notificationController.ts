import { Request, Response, NextFunction } from "express";
import notificationService from "../../services/notification/notificationService";

class NotificationController {
  async create(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const notification =
        await notificationService.createNotification({
          ...req.body,
          tenantId: req.user?.tenantId,
        });

      res.status(201).json({
        success: true,
        message: "Notification created successfully",
        data: notification,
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
      const notification =
        await notificationService.getNotificationById(
          req.params.id
        );

      res.status(200).json({
        success: true,
        data: notification,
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
      if (!req.user) {
        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
        return;
      }

      const tenantId = req.user.tenantId;

      if (!tenantId) {
        res.status(401).json({
          success: false,
          message: "Tenant ID missing",
        });
        return;
      }

      const notifications =
        await notificationService.getTenantNotifications(
          tenantId
        );

      res.status(200).json({
        success: true,
        data: notifications,
      });
    } catch (error) {
      console.error("getAll Error:", error);
      next(error);
    }
  }

  async getMyNotifications(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      console.log(
        "========== NOTIFICATION DEBUG =========="
      );

      console.log("req.user:", req.user);

      if (!req.user) {
        console.log("req.user is undefined");

        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });

        return;
      }

      const userId = req.user.userId;

      console.log("userId:", userId);

      if (!userId) {
        console.log("userId missing");

        res.status(401).json({
          success: false,
          message: "Unauthorized",
        });

        return;
      }

      console.log(
        "Fetching notifications for:",
        userId
      );

      const notifications =
        await notificationService.getUserNotifications(
          userId
        );

      console.log(
        "Notifications result:",
        notifications
      );

      res.status(200).json({
        success: true,
        data: notifications,
      });
    } catch (error) {
      console.error(
        "getMyNotifications Error:",
        error
      );

      next(error);
    }
  }

  async markAsRead(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const notification =
        await notificationService.markAsRead(
          req.params.id
        );

      res.status(200).json({
        success: true,
        message: "Notification marked as read",
        data: notification,
      });
    } catch (error) {
      console.error(
        "markAsRead Error:",
        error
      );

      next(error);
    }
  }

  async delete(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      await notificationService.deleteNotification(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message:
          "Notification deleted successfully",
      });
    } catch (error) {
      console.error(
        "deleteNotification Error:",
        error
      );

      next(error);
    }
  }
}

export default new NotificationController();