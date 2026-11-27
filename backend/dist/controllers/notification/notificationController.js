"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const notificationService_1 = __importDefault(require("../../services/notification/notificationService"));
class NotificationController {
    async create(req, res, next) {
        try {
            const notification = await notificationService_1.default.createNotification({
                ...req.body,
                tenantId: req.user?.tenantId,
            });
            res.status(201).json({
                success: true,
                message: "Notification created successfully",
                data: notification,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const notification = await notificationService_1.default.getNotificationById(req.params.id);
            res.status(200).json({
                success: true,
                data: notification,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const notifications = await notificationService_1.default.getTenantNotifications(req.user.tenantId);
            res.status(200).json({
                success: true,
                data: notifications,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getMyNotifications(req, res, next) {
        try {
            const notifications = await notificationService_1.default.getUserNotifications(req.user.userId);
            res.status(200).json({
                success: true,
                data: notifications,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async markAsRead(req, res, next) {
        try {
            const notification = await notificationService_1.default.markAsRead(req.params.id);
            res.status(200).json({
                success: true,
                message: "Notification marked as read",
                data: notification,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await notificationService_1.default.deleteNotification(req.params.id);
            res.status(200).json({
                success: true,
                message: "Notification deleted successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new NotificationController();
