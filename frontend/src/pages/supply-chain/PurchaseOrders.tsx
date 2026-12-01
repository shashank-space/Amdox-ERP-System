import { useState } from "react";
import { Box, Typography } from "@mui/material";

import PurchaseOrderList from "../../components/SupplyChain/PurchaseOrderList";
import PurchaseOrderForm from "../../components/SupplyChain/PurchaseOrderForm";

const PurchaseOrders = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCreated = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const scrollToForm = () => {
    document
      .getElementById("po-create-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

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
        <PurchaseOrderForm onCreated={handleCreated} />
      </Box>

      <PurchaseOrderList
        refreshKey={refreshKey}
        onCreateClick={scrollToForm}
      />
    </Box>
  );
};

export default PurchaseOrders;
