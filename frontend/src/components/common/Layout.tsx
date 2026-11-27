import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";


const headerHeight = 64;

const Layout = () => {
  return (
    <Box sx={{ display: "flex", bgcolor: "#F8FAFC" }}>
      <Header />

      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          mt: `${headerHeight}px`,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            px: 3,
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
            p: 3,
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