import { Box, Typography } from "@mui/material";

import ARInvoiceList from "../../components/finance/ARInvoiceList";

const Receivables = () => {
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
        Accounts Receivable
      </Typography>

      <ARInvoiceList />
    </Box>
  );
};

export default Receivables;