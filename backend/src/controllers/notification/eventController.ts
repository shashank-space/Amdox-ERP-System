import {
  Request,
  Response,
  NextFunction,
} from "express";

import eventService from "../../services/notification/eventService";

class EventController {
  // --------------------------------------------------
  // CREATE EVENT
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

      const event =
        await eventService.publishEvent({
          ...req.body,
          tenantId,
        });

      res.status(201).json({
        success: true,
        message:
          "Event created successfully",
        data: event,
      });
    } catch (error) {
      next(error);
    }
  }

  // --------------------------------------------------
  // GET EVENT BY ID
  // --------------------------------------------------

  async getById(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const event =
        await eventService.getEventById(
          req.params.id
        );

      if (!event) {
        res.status(404).json({
          success: false,
          message: "Event not found",
        });

        return;
      }

      res.status(200).json({
        success: true,
        data: event,
      });
    } catch (error) {
      next(error);
    }
  }

  // --------------------------------------------------
  // GET ALL TENANT EVENTS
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

      const events =
        await eventService.getTenantEvents(
          tenantId
        );

      res.status(200).json({
        success: true,
        data: events,
      });
    } catch (error) {
      next(error);
    }
  }

  // --------------------------------------------------
  // GET PENDING EVENTS
  // --------------------------------------------------

  async getPending(
    req: Request,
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