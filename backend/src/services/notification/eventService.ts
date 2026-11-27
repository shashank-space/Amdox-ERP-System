import {
  IEvent,
  EventStatus,
} from "../../models/notification/Event";

import eventRepository from "../../repositories/notification/eventRepository";

class EventService {
  async publishEvent(
    data: Partial<IEvent>
  ) {
    return await eventRepository.create(
      data
    );
  }

  async getEventById(
    eventId: string
  ) {
    const event =
      await eventRepository.findById(
        eventId
      );

    if (!event) {
      throw new Error(
        "Event not found"
      );
    }

    return event;
  }

  async getTenantEvents(
    tenantId: string
  ) {
    return await eventRepository.findByTenant(
      tenantId
    );
  }

  async getPendingEvents() {
    return await eventRepository.findPending();
  }

  async markProcessed(
    eventId: string
  ) {
    const event =
      await eventRepository.update(
        eventId,
        {
          status:
            EventStatus.PROCESSED,
          processedAt: new Date(),
        }
      );

    if (!event) {
      throw new Error(
        "Event not found"
      );
    }

    return event;
  }

  async markFailed(
    eventId: string
  ) {
    const event =
      await eventRepository.updateStatus(
        eventId,
        EventStatus.FAILED
      );

    if (!event) {
      throw new Error(
        "Event not found"
      );
    }

    return event;
  }
}

export default new EventService();