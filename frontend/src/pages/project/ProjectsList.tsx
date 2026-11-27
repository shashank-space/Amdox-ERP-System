import {
  Box,
  Typography,
} from "@mui/material";

import ProjectForm from "../../components/Projects/ProjectForm";
import ProjectList from "../../components/Projects/ProjectList";

const ProjectsList = () => {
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
        Project Management
      </Typography>

      <Box sx={{ mb: 4 }}>
        <ProjectForm />
      </Box>

      <ProjectList />
    </Box>
  );
};

export default ProjectsList;