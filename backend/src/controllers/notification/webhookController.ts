import { Response, NextFunction } from "express";
import { AuthRequest } from "../../types/request";
import webhookService from "../../services/notification/webhookService";

class WebhookController {
  async create(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const webhook =
        await webhookService.createWebhook({
          ...req.body,
          tenantId: req.user?.tenantId,
        });

      res.status(201).json({
        success: true,
        message: "Webhook created successfully",
        data: webhook,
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
      const webhook =
        await webhookService.getWebhookById(
          req.params.id
        );

      res.status(200).json({
        success: true,
        data: webhook,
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
      const webhooks =
        await webhookService.getTenantWebhooks(
          req.user!.tenantId
        );

      res.status(200).json({
        success: true,
        data: webhooks,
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
      const webhook =
        await webhookService.updateWebhook(
          req.params.id,
          req.body
        );

      res.status(200).json({
        success: true,
        message: "Webhook updated successfully",
        data: webhook,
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
      await webhookService.deleteWebhook(
        req.params.id
      );

      res.status(200).json({
        success: true,
        message: "Webhook deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new WebhookController();