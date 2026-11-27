"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Event_1 = require("../../models/notification/Event");
const eventRepository_1 = __importDefault(require("../../repositories/notification/eventRepository"));
class EventService {
    async publishEvent(data) {
        return await eventRepository_1.default.create(data);
    }
    async getEventById(eventId) {
        const event = await eventRepository_1.default.findById(eventId);
        if (!event) {
            throw new Error("Event not found");
        }
        return event;
    }
    async getTenantEvents(tenantId) {
        return await eventRepository_1.default.findByTenant(tenantId);
    }
    async getPendingEvents() {
        return await eventRepository_1.default.findPending();
    }
    async markProcessed(eventId) {
        const event = await eventRepository_1.default.update(eventId, {
            status: Event_1.EventStatus.PROCESSED,
            processedAt: new Date(),
        });
        if (!event) {
            throw new Error("Event not found");
        }
        return event;
    }
    async markFailed(eventId) {
        const event = await eventRepository_1.default.updateStatus(eventId, Event_1.EventStatus.FAILED);
        if (!event) {
            throw new Error("Event not found");
        }
        return event;
    }
}
exports.default = new EventService();
