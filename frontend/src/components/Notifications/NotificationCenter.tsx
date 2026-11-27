import { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";

import {
  getMyNotifications,
  markAsRead,
  type Notification,
} from "../../services/notificationService";

const NotificationCenter = () => {
  const [notifications, setNotifications] =
    useState<Notification[]>([]);

  const [loading, setLoading] = useState(true);

  /* =======================================================
     LOAD NOTIFICATIONS
  ======================================================= */

  useEffect(() => {
    let mounted = true;

    const loadNotifications = async () => {
      try {
        const response =
          await getMyNotifications();

        console.log(
          "Notification Center Response:",
          response
        );

        if (mounted) {
          setNotifications(
            Array.isArray(response.data)
              ? response.data
              : []
          );
        }
      } catch (error) {
        console.error(
          "Failed to load notifications:",
          error
        );

        if (mounted) {
          setNotifications([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void loadNotifications();

    return () => {
      mounted = false;
    };
  }, []);

  /* =======================================================
     MARK AS READ
  ======================================================= */

  const handleMarkAsRead = async (
    notification: Notification
  ) => {
    if (notification.status === "READ") {
      return;
    }

    try {
      await markAsRead(notification._id);

      setNotifications((previous) =>
        previous.map((item) =>
          item._id === notification._id
            ? {
                ...item,
                status: "READ",
                readAt: new Date().toISOString(),
              }
            : item
        )
      );
    } catch (error) {
      console.error(
        "Failed to mark notification as read:",
        error
      );
    }
  };

  /* =======================================================
     TYPE COLOR
  ======================================================= */

  const getTypeColor = (
    type: Notification["type"]
  ):
    | "info"
    | "success"
    | "warning"
    | "error"
    | "default" => {
    switch (type) {
      case "EMAIL":
        return "info";

      case "SMS":
        return "success";

      case "PUSH":
        return "warning";

      case "IN_APP":
        return "info";

      default:
        return "default";
    }
  };

  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 8,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  /* =======================================================
     PAGE
  ======================================================= */

  return (
    <Card elevation={3}>
      <CardContent>
        <Typography
          variant="h5"
          sx={{
            mb: 3,
            fontWeight: 600,
          }}
        >
          Notification Center
        </Typography>

        {notifications.length === 0 ? (
          <Box
            sx={{
              py: 4,
              textAlign: "center",
            }}
          >
            <Typography color="text.secondary">
              No notifications available.
            </Typography>
          </Box>
        ) : (
          <List>
            {notifications.map(
              (notification) => {
                const isUnread =
                  notification.status !== "READ";

                return (
                  <Box key={notification._id}>
                    <ListItem
                      alignItems="flex-start"
                      onClick={() =>
                        handleMarkAsRead(
                          notification
                        )
                      }
                      sx={{
                        cursor: isUnread
                          ? "pointer"
                          : "default",

                        bgcolor: isUnread
                          ? "action.hover"
                          : "transparent",

                        borderRadius: 1,

                        "&:hover": {
                          bgcolor: isUnread
                            ? "action.selected"
                            : "transparent",
                        },
                      }}
                    >
                      <ListItemText
                        primary={
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent:
                                "space-between",
                              alignItems:
                                "center",
                              gap: 2,
                            }}
                          >
                            <Typography
                              sx={{
                                fontWeight:
                                  isUnread
                                    ? 700
                                    : 600,
                              }}
                            >
                              {
                                notification.title
                              }
                            </Typography>

                            <Chip
                              label={
                                notification.type
                              }
                              color={getTypeColor(
                                notification.type
                              )}
                              size="small"
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography
                              component="span"
                              variant="body2"
                              color="text.secondary"
                              sx={{
                                display: "block",
                                mt: 0.5,
                              }}
                            >
                              {
                                notification.message
                              }
                            </Typography>

                            <Typography
                              component="span"
                              variant="caption"
                              color="text.secondary"
                              sx={{
                                display: "block",
                                mt: 1,
                              }}
                            >
                              {new Date(
                                notification.createdAt
                              ).toLocaleString()}
                            </Typography>

                            {isUnread && (
                              <Typography
                                component="span"
                                variant="caption"
                                sx={{
                                  display:
                                    "block",
                                  mt: 0.5,
                                  fontWeight: 600,
                                  color:
                                    "primary.main",
                                }}
                              >
                                Click to mark
                                as read
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                    </ListItem>

                    <Divider />
                  </Box>
                );
              }
            )}
          </List>
        )}
      </CardContent>
    </Card>
  );
};

export default NotificationCenter;