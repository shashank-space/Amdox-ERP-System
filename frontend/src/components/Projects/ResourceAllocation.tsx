import { useEffect, useState } from "react";

import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Typography,
} from "@mui/material";

import { getProjectResources } from "../../services/projectService";

interface Resource {
  _id: string;
  employee: string;
  role: string;
  project: string;
  allocation: number;
  status: "Allocated" | "Available";
}

const ResourceAllocation = ({ projectId = "" }: { projectId?: string }) => {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResources = async () => {
      try {
        const response = await getProjectResources(projectId);
        setResources(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadResources();
  }, [projectId]);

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
          Resource Allocation
        </Typography>

        <Grid container spacing={3}>
          {resources.map((resource) => (
            <Grid
              key={resource._id}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
              }}
            >
              <Card
                variant="outlined"
                sx={{
                  height: "100%",
                }}
              >
                <CardContent>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <Avatar
                      sx={{
                        mr: 2,
                        width: 56,
                        height: 56,
                      }}
                    >
                      {resource.employee.charAt(0)}
                    </Avatar>

                    <Box>
                      <Typography variant="h6">
                        {resource.employee}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        {resource.role}
                      </Typography>
                    </Box>
                  </Box>

                  <Typography sx={{ mb: 1 }}>
                    <strong>Project:</strong>{" "}
                    {resource.project}
                  </Typography>

                  <Typography sx={{ mb: 2 }}>
                    <strong>Allocation:</strong>{" "}
                    {resource.allocation}%
                  </Typography>

                  <Chip
                    label={resource.status}
                    color={
                      resource.status === "Allocated"
                        ? "success"
                        : "default"
                    }
                  />

                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

      </CardContent>
    </Card>
  );
};

export default ResourceAllocation;