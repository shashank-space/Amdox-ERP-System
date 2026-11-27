"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const eventService_1 = __importDefault(require("../../services/notification/eventService"));
class EventController {
    async create(req, res, next) {
        try {
            const event = await eventService_1.default.publishEvent({
                ...req.body,
                tenantId: req.user?.tenantId,
            });
            res.status(201).json({
                success: true,
                message: "Event created successfully",
                data: event,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const event = await eventService_1.default.getEventById(req.params.id);
            res.status(200).json({
                success: true,
                data: event,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const events = await eventService_1.default.getTenantEvents(req.user.tenantId);
            res.status(200).json({
                success: true,
                data: events,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getPending(req, res, next) {
        try {
            const events = await eventService_1.default.getPendingEvents();
            res.status(200).json({
                success: true,
                data: events,
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new EventController();
