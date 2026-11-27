import { Box, Typography } from "@mui/material";

import APInvoiceList from "../../components/finance/APInvoiceList";

const Payables = () => {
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
        Accounts Payable
      </Typography>

      <APInvoiceList />
    </Box>
  );
};

export default Payables;