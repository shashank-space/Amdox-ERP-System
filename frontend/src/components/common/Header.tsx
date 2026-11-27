import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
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

import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout } from "../../store/slices/authSlice";
import notificationService, {
  type Notification,
} from "../../services/notificationService";

interface HeaderProps {
  onMenuClick?: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);

  const [profileAnchor, setProfileAnchor] =
    useState<HTMLElement | null>(null);

  const [notificationAnchor, setNotificationAnchor] =
    useState<HTMLElement | null>(null);

  const [notifications, setNotifications] =
    useState<Notification[]>([]);

  const [loadingNotifications, setLoadingNotifications] =
    useState(false);

  useEffect(() => {
    let mounted = true;

    const loadInitialNotifications = async () => {
      try {
        const response = await notificationService.getMyNotifications();
        if (mounted && Array.isArray(response.data)) {
          setNotifications(response.data);
        }
      } catch {
        // Ignore initial badge fetch failure
      }
    };

    void loadInitialNotifications();

    return () => {
      mounted = false;
    };
  }, []);

  const openProfileMenu = (event: React.MouseEvent<HTMLElement>) => {
    setProfileAnchor(event.currentTarget);
  };

  const closeProfileMenu = () => {
    setProfileAnchor(null);
  };

  const openNotifications = async (event: React.MouseEvent<HTMLElement>) => {
    setNotificationAnchor(event.currentTarget);
    setLoadingNotifications(true);

    try {
      const response = await notificationService.getMyNotifications();
      setNotifications(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Failed to load notifications:", error);
      setNotifications([]);
    } finally {
      setLoadingNotifications(false);
    }
  };

  const closeNotifications = () => {
    setNotificationAnchor(null);
  };

  const handleNotificationClick = async (notification: Notification) => {
    if (notification.status === "READ") {
      return;
    }

    try {
      await notificationService.markAsRead(notification._id);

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
      console.error("Failed to mark notification as read:", error);
    }
  };

  const handleLogout = () => {
    closeProfileMenu();
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const unreadCount = notifications.filter(
    (notification) => notification.status !== "READ"
  ).length;

  const userInitials =
    `${user?.firstName?.[0] ?? ""}${user?.lastName?.[0] ?? ""}`.toUpperCase() ||
    user?.email?.[0]?.toUpperCase() ||
    "U";

  const displayName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.email ||
    "Account";

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: 1201,
        bgcolor: "#2563EB",
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          aria-label="Open navigation menu"
          onClick={onMenuClick}
          sx={{ mr: 1.5, display: { xs: "inline-flex", md: "none" } }}
        >
          <MenuIcon />
        </IconButton>

        <Typography
          variant="h6"
          onClick={() => navigate("/dashboard")}
          sx={{
            flexGrow: 1,
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: "0.02em",
          }}
        >
          AMDOX ERP
        </Typography>

        <Tooltip title="Notifications">
          <IconButton
            color="inherit"
            aria-label="Notifications"
            onClick={(e) => void openNotifications(e)}
          >
            <Badge badgeContent={unreadCount} color="error" max={99}>
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Tooltip>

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
              width: { xs: 300, sm: 380 },
              maxHeight: 480,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                px: 2,
                py: 1.5,
                borderBottom: 1,
                borderColor: "divider",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  Notifications
                </Typography>
                {unreadCount > 0 && (
                  <Typography variant="body2" color="text.secondary">
                    {unreadCount} unread notification
                    {unreadCount !== 1 ? "s" : ""}
                  </Typography>
                )}
              </Box>

              <Button
                size="small"
                variant="text"
                onClick={() => {
                  closeNotifications();
                  navigate("/notifications");
                }}
              >
                View All
              </Button>
            </Box>

            <Box sx={{ overflow: "auto", flex: 1 }}>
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
                <Box sx={{ px: 2, py: 5, textAlign: "center" }}>
                  <NotificationsIcon
                    sx={{ fontSize: 45, color: "text.disabled", mb: 1 }}
                  />
                  <Typography color="text.secondary">No notifications</Typography>
                </Box>
              ) : (
                <List disablePadding>
                  {notifications.slice(0, 8).map((notification) => {
                    const isUnread = notification.status !== "READ";

                    return (
                      <ListItem
                        key={notification._id}
                        disablePadding
                        divider
                      >
                        <ListItemButton
                          onClick={() =>
                            void handleNotificationClick(notification)
                          }
                          sx={{
                            alignItems: "flex-start",
                            bgcolor: isUnread ? "action.hover" : "transparent",
                            "&:hover": { bgcolor: "action.selected" },
                          }}
                        >
                          <ListItemText
                            primary={
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  gap: 1,
                                }}
                              >
                                <Typography
                                  variant="subtitle1"
                                  sx={{ fontWeight: isUnread ? 700 : 500 }}
                                >
                                  {notification.title}
                                </Typography>

                                {isUnread && (
                                  <Box
                                    sx={{
                                      width: 8,
                                      height: 8,
                                      minWidth: 8,
                                      borderRadius: "50%",
                                      bgcolor: "error.main",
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
                                  sx={{ mt: 0.5 }}
                                >
                                  {notification.message}
                                </Typography>

                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{ display: "block", mt: 1 }}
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
                  })}
                </List>
              )}
            </Box>
          </Box>
        </Popover>

        <Tooltip title="Profile">
          <IconButton color="inherit" onClick={openProfileMenu} sx={{ ml: 0.5 }}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: "#1D4ED8",
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {userInitials}
            </Avatar>
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={profileAnchor}
          open={Boolean(profileAnchor)}
          onClose={closeProfileMenu}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              {displayName}
            </Typography>
            {user?.email && (
              <Typography variant="caption" color="text.secondary">
                {user.email}
              </Typography>
            )}
          </Box>

          <Divider />

          <MenuItem
            onClick={() => {
              navigate("/profile");
              closeProfileMenu();
            }}
          >
            <AccountCircleIcon sx={{ mr: 1 }} />
            Profile
          </MenuItem>

          <MenuItem
            onClick={() => {
              navigate("/settings/general");
              closeProfileMenu();
            }}
          >
            <SettingsIcon sx={{ mr: 1 }} />
            Settings
          </MenuItem>

          <Divider />

          <MenuItem onClick={handleLogout}>
            <LogoutIcon sx={{ mr: 1 }} />
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
