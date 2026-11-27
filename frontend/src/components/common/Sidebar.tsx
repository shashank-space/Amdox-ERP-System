import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import { Link, useLocation } from "react-router-dom";

const drawerWidth = 260;

const menuItems = [
  { title: "Dashboard", path: "/dashboard" },
  { title: "Employees", path: "/hr/employees" },
  { title: "Finance", path: "/finance/ledger" },
  { title: "Inventory", path: "/supply-chain/inventory" },
  { title: "Projects", path: "/projects/list" },
  { title: "Reports", path: "/reports/builder" },
  { title: "Settings", path: "/settings/general" },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          bgcolor: "#081330",
          color: "#fff",
          borderRight: "none",
        },
      }}
    >
      <Toolbar
        sx={{
          minHeight: "64px !important",
        }}
      />

      <List sx={{ mt: 1 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.title}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              mx: 1,
              borderRadius: 2,

              "&.Mui-selected": {
                bgcolor: "#2563EB",
              },

              "&.Mui-selected:hover": {
                bgcolor: "#1D4ED8",
              },
            }}
          >
            <ListItemText primary={item.title} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;