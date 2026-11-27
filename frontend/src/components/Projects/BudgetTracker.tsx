import { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  LinearProgress,
  Typography,
} from "@mui/material";

import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

import { getProjects } from "../../services/projectService";

interface ProjectBudget {
  _id: string;
  name: string;
  budget: number;
  spent: number;
}

const BudgetTracker = () => {
  const [projects, setProjects] = useState<ProjectBudget[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await getProjects();
        setProjects(response.data);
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
    <Grid container spacing={3}>
      {projects.map((project) => {
        const remaining =
          project.budget - project.spent;

        const progress =
          project.budget === 0
            ? 0
            : (project.spent / project.budget) * 100;

        return (
          <Grid
            key={project._id}
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <Card elevation={3}>
              <CardContent>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <AccountBalanceWalletIcon
                    color="primary"
                    sx={{ mr: 2 }}
                  />

                  <Typography variant="h6">
                    {project.name}
                  </Typography>
                </Box>

                <Typography sx={{ mb: 1 }}>
                  Total Budget :
                  ₹{project.budget.toLocaleString()}
                </Typography>

                <Typography sx={{ mb: 1 }}>
                  Spent :
                  ₹{project.spent.toLocaleString()}
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  Remaining :
                  ₹{remaining.toLocaleString()}
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={Math.min(progress, 100)}
                />

                <Typography
                  variant="body2"
                  sx={{ mt: 1 }}
                >
                  {progress.toFixed(1)}% Utilized
                </Typography>

              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default BudgetTracker;