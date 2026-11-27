import { Box, Typography } from "@mui/material";

import PaymentRun from "../../components/finance/PaymentRun";
import CurrencyExchange from "../../components/finance/CurrencyExchange";

const Reports = () => {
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
        Finance Reports
      </Typography>

      <Box sx={{ mb: 4 }}>
        <PaymentRun />
      </Box>

      <CurrencyExchange />
    </Box>
  );
};

export default Reports;