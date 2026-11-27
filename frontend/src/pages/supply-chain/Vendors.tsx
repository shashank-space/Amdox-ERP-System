import { Box, Typography } from "@mui/material";

import VendorPortal from "../../components/SupplyChain/VendorPortal";
import SupplierManagement from "../../components/SupplyChain/SupplierManagement";

const Vendors = () => {
  return (
    <Box
      sx={{
        p: 3,
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 3,
          fontWeight: 700,
        }}
      >
        Vendor & Supplier Management
      </Typography>

      <Box sx={{ mb: 4 }}>
        <VendorPortal />
      </Box>

      <SupplierManagement />
    </Box>
  );
};

export default Vendors;