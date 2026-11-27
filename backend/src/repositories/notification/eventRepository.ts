import Event, {
  IEvent,
  EventStatus,
} from "../../models/notification/Event";

class EventRepository {
  async create(
    data: Partial<IEvent>
  ): Promise<IEvent> {
    return await Event.create(data);
  }

  async findById(
    id: string
  ): Promise<IEvent | null> {
    return await Event.findById(id);
  }

  async findPending(): Promise<IEvent[]> {
    return await Event.find({
      status: EventStatus.PENDING,
    }).sort({
      createdAt: 1,
    });
  }

  async findByTenant(
    tenantId: string
  ): Promise<IEvent[]> {
    return await Event.find({
      tenantId,
    }).sort({
      createdAt: -1,
    });
  }

  async update(
    id: string,
    data: Partial<IEvent>
  ): Promise<IEvent | null> {
    return await Event.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async updateStatus(
    id: string,
    status: EventStatus
  ): Promise<IEvent | null> {
    return await Event.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
  }

  async delete(
    id: string
  ): Promise<IEvent | null> {
    return await Event.findByIdAndDelete(id);
  }
}

export default new EventRepository();