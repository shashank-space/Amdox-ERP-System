import { Box, Typography } from "@mui/material";

import DashboardBuilder from "./DashboardBuilder";

const ExecutiveDashboard = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
        p: 3,
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 1,
        }}
      >
        Executive Dashboard
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: "text.secondary",
          mb: 4,
        }}
      >
        Enterprise Resource Planning Overview
      </Typography>

      <DashboardBuilder />
    </Box>
  );
};

export default ExecutiveDashboard;