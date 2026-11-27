import { Box, Typography } from "@mui/material";

import LeaveManagement from "../../components/hr/LeaveManagement";

const Leave = () => {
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
        Leave Management
      </Typography>

      <LeaveManagement />
    </Box>
  );
};

export default Leave;