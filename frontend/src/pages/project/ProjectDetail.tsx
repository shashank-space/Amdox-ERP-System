import { Box, Typography } from "@mui/material";

import GanttChart from "../../components/Projects/GanttChart";
import ResourceAllocation from "../../components/Projects/ResourceAllocation";
import BudgetTracker from "../../components/Projects/BudgetTracker";

const ProjectDetail = () => {
  return (
    <Box
      sx={{
        p: 3,
        bgcolor: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 4,
          fontWeight: 700,
        }}
      >
        Project Details
      </Typography>

      <Box sx={{ mb: 4 }}>
        <GanttChart />
      </Box>

      <Box sx={{ mb: 4 }}>
        <ResourceAllocation />
      </Box>

      <BudgetTracker />
    </Box>
  );
};

export default ProjectDetail;