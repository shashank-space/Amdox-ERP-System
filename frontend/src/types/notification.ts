export type NotificationType =
  | "info"
  | "success"
  | "warning"
  | "error";

export type NotificationChannel =
  | "in_app"
  | "email"
  | "sms"
  | "push";

export interface Notification {
  _id: string;

  title: string;

  message: string;

  type: NotificationType;

  module:
    | "HR"
    | "Finance"
    | "Supply Chain"
    | "Projects"
    | "Reports"
    | "Settings"
    | "Dashboard"
    | "System";

  recipientId: string;

  isRead: boolean;

  createdAt: string;

  updatedAt: string;
}

export interface NotificationPreference {
  email: boolean;

  sms: boolean;

  push: boolean;

  inApp: boolean;
}

export interface NotificationSettings {
  userId: string;

  preferences: NotificationPreference;

  modules: {
    hr: boolean;
    finance: boolean;
    supplyChain: boolean;
    projects: boolean;
    reports: boolean;
    dashboard: boolean;
    system: boolean;
  };
}

export interface NotificationState {
  notifications: Notification[];

  unreadCount: number;

  loading: boolean;

  error: string | null;
}