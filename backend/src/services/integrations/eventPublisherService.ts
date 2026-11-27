import eventRepository from "../../repositories/notification/eventRepository";

class EventPublisherService {
  async publish(
    tenantId: string,
    eventType: string,
    entityType: string,
    entityId: string,
    payload: Record<string, any>
  ) {
    return await eventRepository.create({
      tenantId: tenantId as any,
      eventType,
      entityType,
      entityId,
      payload,
    });
  }
}

export default new EventPublisherService();