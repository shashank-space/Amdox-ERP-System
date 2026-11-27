"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Notification_1 = require("../../models/notification/Notification");
const notificationRepository_1 = __importDefault(require("../../repositories/notification/notificationRepository"));
class NotificationService {
    async createNotification(data) {
        return await notificationRepository_1.default.create(data);
    }
    async getNotificationById(notificationId) {
        const notification = await notificationRepository_1.default.findById(notificationId);
        if (!notification) {
            throw new Error("Notification not found");
        }
        return notification;
    }
    async getTenantNotifications(tenantId) {
        return await notificationRepository_1.default.findByTenant(tenantId);
    }
    async getUserNotifications(userId) {
        return await notificationRepository_1.default.findByRecipient(userId);
    }
    async markAsRead(notificationId) {
        const notification = await notificationRepository_1.default.update(notificationId, {
            status: Notification_1.NotificationStatus.READ,
            readAt: new Date(),
        });
        if (!notification) {
            throw new Error("Notification not found");
        }
        return notification;
    }
    async deleteNotification(notificationId) {
        const notification = await notificationRepository_1.default.delete(notificationId);
        if (!notification) {
            throw new Error("Notification not found");
        }
        return notification;
    }
}
exports.default = new NotificationService();
