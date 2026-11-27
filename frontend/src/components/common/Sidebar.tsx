import { useState } from "react";
import {
  Box,
  Collapse,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import AssignmentIcon from "@mui/icons-material/Assignment";
import AssessmentIcon from "@mui/icons-material/Assessment";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

import { Link, useLocation } from "react-router-dom";
import { DRAWER_WIDTH } from "../../utils/constants";

interface SubMenuItem {
  title: string;
  path: string;
}

interface MenuItem {
  title: string;
  path?: string;
  prefix?: string;
  icon: React.ReactNode;
  children?: SubMenuItem[];
}

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon fontSize="small" />,
  },
  {
    title: "HR Management",
    prefix: "/hr",
    icon: <PeopleIcon fontSize="small" />,
    children: [
      { title: "Employees", path: "/hr/employees" },
      { title: "Attendance", path: "/hr/attendance" },
      { title: "Leave", path: "/hr/leave" },
      { title: "Payroll", path: "/hr/payroll" },
    ],
  },
  {
    title: "Finance",
    prefix: "/finance",
    icon: <AccountBalanceIcon fontSize="small" />,
    children: [
      { title: "General Ledger", path: "/finance/ledger" },
      { title: "Accounts Payable", path: "/finance/payables" },
      { title: "Accounts Receivable", path: "/finance/receivables" },
      { title: "Finance Reports", path: "/finance/reports" },
    ],
  },
  {
    title: "Supply Chain",
    prefix: "/supply-chain",
    icon: <Inventory2Icon fontSize="small" />,
    children: [
      { title: "Inventory", path: "/supply-chain/inventory" },
      { title: "Purchase Orders", path: "/supply-chain/purchase-orders" },
      { title: "Vendors", path: "/supply-chain/vendors" },
      { title: "Forecasting", path: "/supply-chain/forecasting" },
    ],
  },
  {
    title: "Projects",
    prefix: "/projects",
    icon: <AssignmentIcon fontSize="small" />,
    children: [
      { title: "All Projects", path: "/projects/list" },
      { title: "Resource Planning", path: "/projects/resources" },
    ],
  },
  {
    title: "Reports",
    prefix: "/reports",
    icon: <AssessmentIcon fontSize="small" />,
    children: [
      { title: "Report Builder", path: "/reports/builder" },
      { title: "Export Reports", path: "/reports/export" },
      { title: "Audit Log", path: "/reports/audit-log" },
      { title: "Scheduled Reports", path: "/reports/scheduled" },
    ],
  },
  {
    title: "Notifications",
    path: "/notifications",
    icon: <NotificationsIcon fontSize="small" />,
  },
  {
    title: "Settings",
    prefix: "/settings",
    icon: <SettingsIcon fontSize="small" />,
    children: [
      { title: "General", path: "/settings/general" },
      { title: "Users", path: "/settings/users" },
      { title: "Roles & Permissions", path: "/settings/roles" },
      { title: "Integrations", path: "/settings/integrations" },
    ],
  },
];

const Sidebar = ({ mobileOpen, onClose }: SidebarProps) => {
  const location = useLocation();

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of menuItems) {
      if (item.prefix && location.pathname.startsWith(item.prefix)) {
        initial[item.title] = true;
      }
    }
    return initial;
  });

  const toggleGroup = (title: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const drawerContent = (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <Toolbar sx={{ minHeight: "64px !important" }} />

      <List sx={{ mt: 1, px: 1, overflowY: "auto", flex: 1 }}>
        {menuItems.map((item) => {
          if (!item.children && item.path) {
            const isSelected = location.pathname === item.path;
            return (
              <ListItemButton
                key={item.title}
                component={Link}
                to={item.path}
                selected={isSelected}
                onClick={onClose}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  color: "#CBD5E1",
                  "&.Mui-selected": {
                    bgcolor: "#2563EB",
                    color: "#FFFFFF",
                  },
                  "&.Mui-selected:hover": {
                    bgcolor: "#1D4ED8",
                  },
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.08)",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "inherit", minWidth: 36 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.title}
                  slotProps={{
                    primary: {
                      sx: { fontSize: 14, fontWeight: isSelected ? 600 : 500 },
                    },
                  }}
                />
              </ListItemButton>
            );
          }

          const groupActive = Boolean(
            item.prefix && location.pathname.startsWith(item.prefix)
          );
          const isOpen = openGroups[item.title] ?? groupActive;

          return (
            <Box key={item.title} sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => toggleGroup(item.title)}
                sx={{
                  borderRadius: 2,
                  color: groupActive ? "#FFFFFF" : "#CBD5E1",
                  bgcolor: groupActive ? "rgba(37, 99, 235, 0.2)" : "transparent",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.08)",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "inherit", minWidth: 36 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.title}
                  slotProps={{
                    primary: {
                      sx: { fontSize: 14, fontWeight: groupActive ? 600 : 500 },
                    },
                  }}
                />
                {isOpen ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
              </ListItemButton>

              <Collapse in={isOpen} timeout="auto" unmountOnExit>
                <List component="div" disablePadding sx={{ pl: 2, mt: 0.5 }}>
                  {item.children?.map((child) => {
                    const isChildSelected = location.pathname === child.path;
                    return (
                      <ListItemButton
                        key={child.path}
                        component={Link}
                        to={child.path}
                        selected={isChildSelected}
                        onClick={onClose}
                        sx={{
                          borderRadius: 2,
                          py: 0.75,
                          mb: 0.25,
                          color: "#94A3B8",
                          "&.Mui-selected": {
                            bgcolor: "#2563EB",
                            color: "#FFFFFF",
                          },
                          "&.Mui-selected:hover": {
                            bgcolor: "#1D4ED8",
                          },
                          "&:hover": {
                            bgcolor: "rgba(255,255,255,0.08)",
                            color: "#FFFFFF",
                          },
                        }}
                      >
                        <ListItemText
                          primary={child.title}
                          slotProps={{
                            primary: {
                              sx: {
                                fontSize: 13.5,
                                fontWeight: isChildSelected ? 600 : 400,
                              },
                            },
                          }}
                        />
                      </ListItemButton>
                    );
                  })}
                </List>
              </Collapse>
            </Box>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            bgcolor: "#081330",
            color: "#fff",
            borderRight: "none",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            bgcolor: "#081330",
            color: "#fff",
            borderRight: "none",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
