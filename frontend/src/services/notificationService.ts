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

export interface NotificationPreferencesData {
  email: boolean;
  sms: boolean;
  push: boolean;
  system: boolean;
}

export interface NotificationPreferencesResponse {
  success: boolean;
  data: NotificationPreferencesData;
  message?: string;
}

const PREFERENCES_STORAGE_KEY = "amdox_notification_preferences";

const DEFAULT_PREFERENCES: NotificationPreferencesData = {
  email: false,
  sms: false,
  push: true,
  system: true,
};

const readStoredPreferences = (): NotificationPreferencesData => {
  try {
    const raw = localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFERENCES };
    return { ...DEFAULT_PREFERENCES, ...(JSON.parse(raw) as Partial<NotificationPreferencesData>) };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
};

/* =========================================================
   NOTIFICATION PREFERENCES
========================================================= */

export const getNotificationPreferences =
  async (): Promise<NotificationPreferencesResponse> => {
    try {
      const response = await api.get<NotificationPreferencesResponse>(
        "/notifications/preferences"
      );
      if (response.data?.data) {
        localStorage.setItem(
          PREFERENCES_STORAGE_KEY,
          JSON.stringify(response.data.data)
        );
        return response.data;
      }
    } catch {
      // Fallback to locally stored preferences when backend endpoint is unavailable
    }

    return {
      success: true,
      data: readStoredPreferences(),
    };
  };

export const updateNotificationPreferences = async (
  preferences: NotificationPreferencesData
): Promise<NotificationPreferencesResponse> => {
  localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));

  try {
    const response = await api.put<NotificationPreferencesResponse>(
      "/notifications/preferences",
      preferences
    );
    if (response.data?.data) {
      return response.data;
    }
  } catch {
    // Keep local preference update when backend endpoint is unavailable
  }

  return {
    success: true,
    data: preferences,
    message: "Preferences saved",
  };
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
  getNotificationPreferences,
  updateNotificationPreferences,
};