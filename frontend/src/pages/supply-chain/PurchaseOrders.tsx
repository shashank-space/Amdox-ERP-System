import { Box, Typography } from "@mui/material";

import PurchaseOrderList from "../../components/SupplyChain/PurchaseOrderList";
import PurchaseOrderForm from "../../components/SupplyChain/PurchaseOrderForm";

const PurchaseOrders = () => {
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
        Purchase Orders
      </Typography>

      <Box sx={{ mb: 4 }}>
        <PurchaseOrderForm />
      </Box>

      <PurchaseOrderList />
    </Box>
  );
};

export default PurchaseOrders;