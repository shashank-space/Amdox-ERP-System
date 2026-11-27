import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import api from "../../services/api";

import type {
  Notification,
  NotificationSettings,
} from "../../types";

import type { RootState } from "../store";

interface NotificationState {
  notifications: Notification[];

  settings: NotificationSettings | null;

  unreadCount: number;

  loading: boolean;

  error: string | null;
}

const initialState: NotificationState = {
  notifications: [],

  settings: null,

  unreadCount: 0,

  loading: false,

  error: null,
};

const getErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const response = (error as { response?: unknown }).response;

    if (
      typeof response === "object" &&
      response !== null &&
      "data" in response
    ) {
      const data = (response as { data?: unknown }).data;

      if (
        typeof data === "object" &&
        data !== null &&
        "message" in data
      ) {
        const message = (data as { message?: unknown }).message;

        if (typeof message === "string") {
          return message;
        }
      }
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};

export const fetchNotifications = createAsyncThunk<
  Notification[],
  void,
  { rejectValue: string }
>(
  "notification/fetchAll",

  async (_, { rejectWithValue }) => {
    try {
      const response =
        await api.get<Notification[]>(
          "/notifications"
        );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        getErrorMessage(
          error,
          "Failed to fetch notifications"
        )
      );
    }
  }
);

export const fetchNotificationSettings =
  createAsyncThunk<
    NotificationSettings,
    void,
    { rejectValue: string }
  >(
    "notification/fetchSettings",

    async (_, { rejectWithValue }) => {
      try {
        const response =
          await api.get<NotificationSettings>(
            "/notifications/settings"
          );

        return response.data;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to fetch settings"
          )
        );
      }
    }
  );

export const markNotificationAsRead =
  createAsyncThunk<
    string,
    string,
    { rejectValue: string }
  >(
    "notification/markRead",

    async (id, { rejectWithValue }) => {
      try {
        await api.patch(
          `/notifications/${id}/read`
        );

        return id;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to mark notification as read"
          )
        );
      }
    }
  );

export const deleteNotification =
  createAsyncThunk<
    string,
    string,
    { rejectValue: string }
  >(
    "notification/delete",

    async (id, { rejectWithValue }) => {
      try {
        await api.delete(
          `/notifications/${id}`
        );

        return id;
      } catch (error) {
        return rejectWithValue(
          getErrorMessage(
            error,
            "Failed to delete notification"
          )
        );
      }
    }
  );

const notificationSlice = createSlice({
  name: "notification",

  initialState,

  reducers: {
    clearNotificationError(state) {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;

        state.notifications = action.payload;

        state.unreadCount =
          action.payload.filter(
            (notification) => !notification.isRead
          ).length;
      })

      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;

        state.error =
          action.payload ??
          "Failed to fetch notifications";
      })

      .addCase(
        fetchNotificationSettings.fulfilled,
        (state, action) => {
          state.settings = action.payload;
        }
      )

      .addCase(
        markNotificationAsRead.fulfilled,
        (state, action) => {
          const notification =
            state.notifications.find(
              (item) =>
                item._id === action.payload
            );

          if (
            notification &&
            !notification.isRead
          ) {
            notification.isRead = true;

            state.unreadCount--;
          }
        }
      )

      .addCase(
        deleteNotification.fulfilled,
        (state, action) => {
          state.notifications =
            state.notifications.filter(
              (item) =>
                item._id !== action.payload
            );

          state.unreadCount =
            state.notifications.filter(
              (item) => !item.isRead
            ).length;
        }
      );
  },
});

export const {
  clearNotificationError,
} = notificationSlice.actions;

export const selectNotifications = (
  state: RootState
) => state.notification.notifications;

export const selectUnreadCount = (
  state: RootState
) => state.notification.unreadCount;

export const selectNotificationSettings = (
  state: RootState
) => state.notification.settings;

export default notificationSlice.reducer;