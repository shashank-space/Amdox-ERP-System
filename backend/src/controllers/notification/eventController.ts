import { Response, NextFunction } from "express";
import { AuthRequest } from "../../types/request";
import eventService from "../../services/notification/eventService";

class EventController {
  async create(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const event =
        await eventService.publishEvent({
          ...req.body,
          tenantId: req.user?.tenantId,
        });

      res.status(201).json({
        success: true,
        message: "Event created successfully",
        data: event,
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
      const event =
        await eventService.getEventById(
          req.params.id
        );

      res.status(200).json({
        success: true,
        data: event,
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
      const events =
        await eventService.getTenantEvents(
          req.user!.tenantId
        );

      res.status(200).json({
        success: true,
        data: events,
      });
    } catch (error) {
      next(error);
    }
  }

  async getPending(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const events =
        await eventService.getPendingEvents();

      res.status(200).json({
        success: true,
        data: events,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new EventController();