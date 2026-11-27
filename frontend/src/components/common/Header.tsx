import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  Badge,
  Tooltip,
  Menu,
  MenuItem,
  Divider,
  Popover,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  CircularProgress,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

import notificationService, {
  type Notification,
} from "../../services/notificationService";

interface User {
  _id?: string;
  username: string;
  email: string;
  avatar?: string;
}

const Header = () => {
  const navigate = useNavigate();

  const [profileAnchor, setProfileAnchor] =
    useState<HTMLElement | null>(null);

  const [notificationAnchor, setNotificationAnchor] =
    useState<HTMLElement | null>(null);

  const [notifications, setNotifications] =
    useState<Notification[]>([]);

  const [loadingNotifications, setLoadingNotifications] =
    useState(false);

  const user: User | null = (() => {
    try {
      return JSON.parse(
        localStorage.getItem("user") || "null"
      );
    } catch {
      return null;
    }
  })();

  /* =======================================================
     PROFILE
  ======================================================= */

  const openProfileMenu = (
    event: React.MouseEvent<HTMLElement>
  ) => {
    setProfileAnchor(event.currentTarget);
  };

  const closeProfileMenu = () => {
    setProfileAnchor(null);
  };

  /* =======================================================
     NOTIFICATIONS
  ======================================================= */

  const openNotifications = async (
    event: React.MouseEvent<HTMLElement>
  ) => {
    setNotificationAnchor(event.currentTarget);
    setLoadingNotifications(true);

    try {
      const response =
        await notificationService.getMyNotifications();

      console.log(
        "Notifications Response:",
        response
      );

      if (Array.isArray(response.data)) {
        setNotifications(response.data);
      } else {
        setNotifications([]);
      }
    } catch (error) {
      console.error(
        "Failed to load notifications:",
        error
      );

      setNotifications([]);
    } finally {
      setLoadingNotifications(false);
    }
  };

  const closeNotifications = () => {
    setNotificationAnchor(null);
  };

  /* =======================================================
     MARK NOTIFICATION AS READ
  ======================================================= */

  const handleNotificationClick = async (
    notification: Notification
  ) => {
    if (notification.status === "READ") {
      return;
    }

    try {
      await notificationService.markAsRead(
        notification._id
      );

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
     LOGOUT
  ======================================================= */

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  /* =======================================================
     UNREAD COUNT
  ======================================================= */

  const unreadCount = notifications.filter(
    (notification) =>
      notification.status !== "READ"
  ).length;

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: 1201,
        bgcolor: "#2563EB",
      }}
    >
      <Toolbar>
        {/* =================================================
            BRAND
        ================================================== */}

        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontWeight: 700,
          }}
        >
          AMDOX ERP
        </Typography>

        {/* =================================================
            NOTIFICATION BELL
        ================================================== */}

        <Tooltip title="Notifications">
          <IconButton
            color="inherit"
            onClick={openNotifications}
          >
            <Badge
              badgeContent={unreadCount}
              color="error"
              max={99}
            >
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* =================================================
            NOTIFICATION POPOVER
        ================================================== */}

        <Popover
          open={Boolean(notificationAnchor)}
          anchorEl={notificationAnchor}
          onClose={closeNotifications}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <Box
            sx={{
              width: {
                xs: 300,
                sm: 380,
              },
              maxHeight: 500,
              overflow: "auto",
            }}
          >
            {/* Header */}

            <Box
              sx={{
                px: 2,
                py: 1.5,
                borderBottom: 1,
                borderColor: "divider",
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                }}
              >
                Notifications
              </Typography>

              {unreadCount > 0 && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {unreadCount} unread notification
                  {unreadCount !== 1 ? "s" : ""}
                </Typography>
              )}
            </Box>

            {/* Loading */}

            {loadingNotifications ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  py: 5,
                }}
              >
                <CircularProgress size={30} />
              </Box>
            ) : notifications.length === 0 ? (
              /* Empty */

              <Box
                sx={{
                  px: 2,
                  py: 5,
                  textAlign: "center",
                }}
              >
                <NotificationsIcon
                  sx={{
                    fontSize: 45,
                    color: "text.disabled",
                    mb: 1,
                  }}
                />

                <Typography
                  color="text.secondary"
                >
                  No notifications
                </Typography>
              </Box>
            ) : (
              /* Notification List */

              <List disablePadding>
                {notifications.map(
                  (notification) => {
                    const isUnread =
                      notification.status !==
                      "READ";

                    return (
                      <ListItem
                        key={notification._id}
                        disablePadding
                        divider
                      >
                        <ListItemButton
                          onClick={() =>
                            handleNotificationClick(
                              notification
                            )
                          }
                          sx={{
                            alignItems:
                              "flex-start",

                            bgcolor: isUnread
                              ? "action.hover"
                              : "transparent",

                            "&:hover": {
                              bgcolor:
                                "action.selected",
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
                                  gap: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle1"
                                  sx={{
                                    fontWeight:
                                      isUnread
                                        ? 700
                                        : 500,
                                  }}
                                >
                                  {
                                    notification.title
                                  }
                                </Typography>

                                {isUnread && (
                                  <Box
                                    sx={{
                                      width: 8,
                                      height: 8,
                                      minWidth: 8,
                                      borderRadius:
                                        "50%",
                                      bgcolor:
                                        "error.main",
                                      mt: 1,
                                    }}
                                  />
                                )}
                              </Box>
                            }
                            secondary={
                              <Box>
                                <Typography
                                  variant="body2"
                                  color="text.secondary"
                                  sx={{
                                    mt: 0.5,
                                  }}
                                >
                                  {
                                    notification.message
                                  }
                                </Typography>

                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{
                                    display:
                                      "block",
                                    mt: 1,
                                  }}
                                >
                                  {new Date(
                                    notification.createdAt
                                  ).toLocaleString()}
                                </Typography>
                              </Box>
                            }
                          />
                        </ListItemButton>
                      </ListItem>
                    );
                  }
                )}
              </List>
            )}
          </Box>
        </Popover>

        {/* =================================================
            PROFILE
        ================================================== */}

        <Tooltip title="Profile">
          <IconButton
            color="inherit"
            onClick={openProfileMenu}
          >
            <Avatar
              src={user?.avatar}
              sx={{
                width: 36,
                height: 36,
              }}
            >
              {user?.username?.[0]?.toUpperCase() ||
                "U"}
            </Avatar>
          </IconButton>
        </Tooltip>

        {/* =================================================
            PROFILE MENU
        ================================================== */}

        <Menu
          anchorEl={profileAnchor}
          open={Boolean(profileAnchor)}
          onClose={closeProfileMenu}
        >
          <MenuItem
            onClick={() => {
              navigate("/profile");
              closeProfileMenu();
            }}
          >
            <AccountCircleIcon
              sx={{ mr: 1 }}
            />

            Profile
          </MenuItem>

          <MenuItem
            onClick={() => {
              navigate("/settings/general");
              closeProfileMenu();
            }}
          >
            <SettingsIcon
              sx={{ mr: 1 }}
            />

            Settings
          </MenuItem>

          <Divider />

          <MenuItem
            onClick={handleLogout}
          >
            <LogoutIcon
              sx={{ mr: 1 }}
            />

            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header;