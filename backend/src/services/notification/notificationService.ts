import {
  INotification,
  NotificationStatus,
} from "../../models/notification/Notification";

import notificationRepository from "../../repositories/notification/notificationRepository";

class NotificationService {
  async createNotification(
    data: Partial<INotification>
  ) {
    return await notificationRepository.create(
      data
    );
  }

  async getNotificationById(
    notificationId: string
  ) {
    const notification =
      await notificationRepository.findById(
        notificationId
      );

    if (!notification) {
      throw new Error(
        "Notification not found"
      );
    }

    return notification;
  }

  async getTenantNotifications(
    tenantId: string
  ) {
    return await notificationRepository.findByTenant(
      tenantId
    );
  }

  async getUserNotifications(
    userId: string
  ) {
    return await notificationRepository.findByRecipient(
      userId
    );
  }

  async markAsRead(
    notificationId: string
  ) {
    const notification =
      await notificationRepository.update(
        notificationId,
        {
          status:
            NotificationStatus.READ,
          readAt: new Date(),
        }
      );

    if (!notification) {
      throw new Error(
        "Notification not found"
      );
    }

    return notification;
  }

  async deleteNotification(
    notificationId: string
  ) {
    const notification =
      await notificationRepository.delete(
        notificationId
      );

    if (!notification) {
      throw new Error(
        "Notification not found"
      );
    }

    return notification;
  }
}

export default new NotificationService();