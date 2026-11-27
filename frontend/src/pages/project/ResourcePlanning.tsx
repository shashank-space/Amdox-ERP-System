import { Box, Typography } from "@mui/material";

import ResourceAllocation from "../../components/Projects/ResourceAllocation";
import BudgetTracker from "../../components/Projects/BudgetTracker";

const ResourcePlanning = () => {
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
          mb: 4,
          fontWeight: 700,
        }}
      >
        Resource Planning
      </Typography>

      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h6"
          sx={{ mb: 2 }}
        >
          Resource Allocation
        </Typography>

        <ResourceAllocation />
      </Box>

      <Box>
        <Typography
          variant="h6"
          sx={{ mb: 2 }}
        >
          Budget Overview
        </Typography>

        <BudgetTracker />
      </Box>
    </Box>
  );
};

export default ResourcePlanning;