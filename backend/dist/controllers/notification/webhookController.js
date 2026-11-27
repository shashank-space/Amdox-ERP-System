"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const webhookService_1 = __importDefault(require("../../services/notification/webhookService"));
class WebhookController {
    async create(req, res, next) {
        try {
            const webhook = await webhookService_1.default.createWebhook({
                ...req.body,
                tenantId: req.user?.tenantId,
            });
            res.status(201).json({
                success: true,
                message: "Webhook created successfully",
                data: webhook,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const webhook = await webhookService_1.default.getWebhookById(req.params.id);
            res.status(200).json({
                success: true,
                data: webhook,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const webhooks = await webhookService_1.default.getTenantWebhooks(req.user.tenantId);
            res.status(200).json({
                success: true,
                data: webhooks,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const webhook = await webhookService_1.default.updateWebhook(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: "Webhook updated successfully",
                data: webhook,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await webhookService_1.default.deleteWebhook(req.params.id);
            res.status(200).json({
                success: true,
                message: "Webhook deleted successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new WebhookController();
