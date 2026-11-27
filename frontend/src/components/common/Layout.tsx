import { useState } from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { DRAWER_WIDTH } from "../../utils/constants";

const HEADER_HEIGHT = 64;

const Layout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Header onMenuClick={handleDrawerToggle} />

      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { xs: "100%", md: `calc(100% - ${DRAWER_WIDTH}px)` },
          display: "flex",
          flexDirection: "column",
          minHeight: `calc(100vh - ${HEADER_HEIGHT}px)`,
          mt: `${HEADER_HEIGHT}px`,
          overflowX: "hidden",
        }}
      >
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            py: 1.5,
            bgcolor: "#fff",
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <Navbar />
        </Box>

        <Box
          sx={{
            flex: 1,
            p: { xs: 2, sm: 3 },
            bgcolor: "#F8FAFC",
          }}
        >
          <Outlet />
        </Box>

        <Footer />
      </Box>
    </Box>
  );
};

export default Layout;