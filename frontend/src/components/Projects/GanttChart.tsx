import { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  LinearProgress,
  Typography,
} from "@mui/material";

import { getProjects } from "../../services/projectService";

interface Project {
  _id: string;
  name: string;
  manager: string;
  startDate: string;
  endDate: string;
  progress: number;
  status: "Planning" | "In Progress" | "Completed";
}

const GanttChart = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await getProjects();
        setProjects(response.data as Project[]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 8,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Card elevation={3}>
      <CardContent>

        <Typography
          variant="h5"
          sx={{
            mb: 3,
            fontWeight: 600,
          }}
        >
          Project Timeline
        </Typography>

        {projects.map((project) => (
          <Box
            key={project._id}
            sx={{
              mb: 4,
              p: 2,
              border: "1px solid #e0e0e0",
              borderRadius: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 1,
              }}
            >
              <Typography
                variant="h6"
              >
                {project.name}
              </Typography>

              <Chip
                label={project.status}
                color={
                  project.status === "Completed"
                    ? "success"
                    : project.status === "In Progress"
                    ? "info"
                    : "warning"
                }
              />
            </Box>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              Manager: {project.manager}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              {project.startDate} - {project.endDate}
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Typography
                variant="body2"
                sx={{ mb: 1 }}
              >
                Progress {project.progress}%
              </Typography>

              <LinearProgress
                variant="determinate"
                value={project.progress}
              />
            </Box>
          </Box>
        ))}

      </CardContent>
    </Card>
  );
};

export default GanttChart;