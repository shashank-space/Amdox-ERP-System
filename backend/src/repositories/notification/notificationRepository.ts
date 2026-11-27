import Notification, {
  INotification,
  NotificationStatus,
} from "../../models/notification/Notification";

class NotificationRepository {
  async create(
    data: Partial<INotification>
  ): Promise<INotification> {
    return await Notification.create(data);
  }

  async findById(
    id: string
  ): Promise<INotification | null> {
    return await Notification.findById(id)
      .populate("recipientId");
  }

  async findByRecipient(
    recipientId: string
  ): Promise<INotification[]> {
    return await Notification.find({
      recipientId,
    }).sort({
      createdAt: -1,
    });
  }

  async findByTenant(
    tenantId: string
  ): Promise<INotification[]> {
    return await Notification.find({
      tenantId,
    }).sort({
      createdAt: -1,
    });
  }

  async update(
    id: string,
    data: Partial<INotification>
  ): Promise<INotification | null> {
    return await Notification.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  }

  async updateStatus(
    id: string,
    status: NotificationStatus
  ): Promise<INotification | null> {
    return await Notification.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
  }

  async delete(
    id: string
  ): Promise<INotification | null> {
    return await Notification.findByIdAndDelete(
      id
    );
  }
}

export default new NotificationRepository();