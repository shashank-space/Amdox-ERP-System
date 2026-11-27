import {
  Request,
  Response,
  NextFunction,
} from "express";

import webhookService from "../../services/notification/webhookService";

class WebhookController {
  // --------------------------------------------------
  // CREATE WEBHOOK
  // --------------------------------------------------

  async create(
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
          message: "Tenant ID is missing",
          code: "TENANT_ID_MISSING",
        });

        return;
      }

      const webhook =
        await webhookService.createWebhook({
          ...req.body,
          tenantId,
        });

      res.status(201).json({
        success: true,
        message:
          "Webhook created successfully",
        data: webhook,
      });
    } catch (error) {
      next(error);
    }
  }

  // --------------------------------------------------
  // GET WEBHOOK BY ID
  // --------------------------------------------------

  async getById(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const webhook =
        await webhookService.getWebhookById(
          req.params.id
        );

      if (!webhook) {
        res.status(404).json({
          success: false,
          message: "Webhook not found",
        });

        return;
      }

      res.status(200).json({
        success: true,
        data: webhook,
      });
    } catch (error) {
      next(error);
    }
  }

  // --------------------------------------------------
  // GET ALL TENANT WEBHOOKS
  // --------------------------------------------------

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
          message: "Tenant ID is missing",
          code: "TENANT_ID_MISSING",
        });

        return;
      }

      const webhooks =
        await webhookService.getTenantWebhooks(
          tenantId
        );

      res.status(200).json({
        success: true,
        data: webhooks,
      });
    } catch (error) {
      next(error);
    }
  }

  // --------------------------------------------------
  // UPDATE WEBHOOK
  // --------------------------------------------------

  async update(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const webhook =
        await webhookService.updateWebhook(
          req.params.id,
          req.body
        );

      if (!webhook) {
        res.status(404).json({
          success: false,
          message: "Webhook not found",
        });

        return;
      }

      res.status(200).json({
        success: true,
        message:
          "Webhook updated successfully",
        data: webhook,
      });
    } catch (error) {
      next(error);
    }
  }

  // --------------------------------------------------
  // DELETE WEBHOOK
  // --------------------------------------------------

  async delete(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const webhook =
        await webhookService.deleteWebhook(
          req.params.id
        );

      if (!webhook) {
        res.status(404).json({
          success: false,
          message: "Webhook not found",
        });

        return;
      }

      res.status(200).json({
        success: true,
        message:
          "Webhook deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new WebhookController();