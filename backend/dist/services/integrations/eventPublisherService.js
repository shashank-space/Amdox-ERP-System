"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const eventRepository_1 = __importDefault(require("../../repositories/notification/eventRepository"));
class EventPublisherService {
    async publish(tenantId, eventType, entityType, entityId, payload) {
        return await eventRepository_1.default.create({
            tenantId: tenantId,
            eventType,
            entityType,
            entityId,
            payload,
        });
    }
}
exports.default = new EventPublisherService();
