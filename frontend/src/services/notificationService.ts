import api from "./api";

/* =========================================================
   TYPES
========================================================= */

export type NotificationType =
  | "EMAIL"
  | "SMS"
  | "PUSH"
  | "IN_APP";

export type NotificationStatus =
  | "PENDING"
  | "SENT"
  | "FAILED"
  | "READ";

export interface Notification {
  _id: string;
  tenantId: string;
  recipientId: string;
  title: string;
  message: string;
  type: NotificationType;
  status: NotificationStatus;
  metadata?: Record<string, unknown>;
  sentAt?: string;
  readAt?: string;
  createdAt: string;
  updatedAt: string;
}

/* =========================================================
   API RESPONSE
========================================================= */

export interface NotificationResponse {
  success: boolean;
  data: Notification;
  message?: string;
}

export interface NotificationsResponse {
  success: boolean;
  data: Notification[];
  message?: string;
}

/* =========================================================
   GET ALL TENANT NOTIFICATIONS
========================================================= */

export const getNotifications =
  async (): Promise<NotificationsResponse> => {
    const response =
      await api.get<NotificationsResponse>(
        "/notifications"
      );

    return response.data;
  };

/* =========================================================
   GET CURRENT USER NOTIFICATIONS
========================================================= */

export const getMyNotifications =
  async (): Promise<NotificationsResponse> => {
    const response =
      await api.get<NotificationsResponse>(
        "/notifications/me"
      );

    return response.data;
  };

/* =========================================================
   GET NOTIFICATION BY ID
========================================================= */

export const getNotification = async (
  id: string
): Promise<NotificationResponse> => {
  const response =
    await api.get<NotificationResponse>(
      `/notifications/${id}`
    );

  return response.data;
};

/* =========================================================
   MARK AS READ
========================================================= */

export const markAsRead = async (
  id: string
): Promise<NotificationResponse> => {
  const response =
    await api.patch<NotificationResponse>(
      `/notifications/${id}/read`
    );

  return response.data;
};

/* =========================================================
   DELETE NOTIFICATION
========================================================= */

export const deleteNotification = async (
  id: string
): Promise<{
  success: boolean;
  message: string;
}> => {
  const response =
    await api.delete<{
      success: boolean;
      message: string;
    }>(`/notifications/${id}`);

  return response.data;
};

/* =========================================================
   DEFAULT EXPORT
========================================================= */

export default {
  getNotifications,
  getMyNotifications,
  getNotification,
  markAsRead,
  deleteNotification,
};