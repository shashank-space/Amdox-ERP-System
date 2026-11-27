import { Box, Typography } from "@mui/material";

import PayrollDashboard from "../../components/hr/PayrollDashboard";

const Payroll = () => {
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
        Payroll
      </Typography>

      <PayrollDashboard />
    </Box>
  );
};

export default Payroll;