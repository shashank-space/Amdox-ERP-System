"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Notification_1 = __importDefault(require("../../models/notification/Notification"));
class NotificationRepository {
    async create(data) {
        return await Notification_1.default.create(data);
    }
    async findById(id) {
        return await Notification_1.default.findById(id)
            .populate("recipientId");
    }
    async findByRecipient(recipientId) {
        return await Notification_1.default.find({
            recipientId,
        }).sort({
            createdAt: -1,
        });
    }
    async findByTenant(tenantId) {
        return await Notification_1.default.find({
            tenantId,
        }).sort({
            createdAt: -1,
        });
    }
    async update(id, data) {
        return await Notification_1.default.findByIdAndUpdate(id, data, { new: true });
    }
    async updateStatus(id, status) {
        return await Notification_1.default.findByIdAndUpdate(id, { status }, { new: true });
    }
    async delete(id) {
        return await Notification_1.default.findByIdAndDelete(id);
    }
}
exports.default = new NotificationRepository();
