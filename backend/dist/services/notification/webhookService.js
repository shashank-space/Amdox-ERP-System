"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const webhookRepository_1 = __importDefault(require("../../repositories/notification/webhookRepository"));
class WebhookService {
    async createWebhook(data) {
        return await webhookRepository_1.default.create(data);
    }
    async getWebhookById(webhookId) {
        const webhook = await webhookRepository_1.default.findById(webhookId);
        if (!webhook) {
            throw new Error("Webhook not found");
        }
        return webhook;
    }
    async getTenantWebhooks(tenantId) {
        return await webhookRepository_1.default.findByTenant(tenantId);
    }
    async getWebhooksByEvent(eventName) {
        return await webhookRepository_1.default.findActiveByEvent(eventName);
    }
    async updateWebhook(webhookId, data) {
        const webhook = await webhookRepository_1.default.update(webhookId, data);
        if (!webhook) {
            throw new Error("Webhook not found");
        }
        return webhook;
    }
    async deleteWebhook(webhookId) {
        const webhook = await webhookRepository_1.default.delete(webhookId);
        if (!webhook) {
            throw new Error("Webhook not found");
        }
        return webhook;
    }
}
exports.default = new WebhookService();
