import { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";

import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

import { getProjects } from "../../services/projectService";

interface ProjectBudget {
  _id: string;
  name?: string;
  projectName?: string;
  budget?: number;
  spent?: number;
}

const BudgetTracker = () => {
  const [projects, setProjects] = useState<ProjectBudget[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await getProjects();
        setProjects(
          Array.isArray(response.data) ? (response.data as ProjectBudget[]) : []
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    void loadProjects();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (projects.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: "center" }}>
        <Typography color="text.secondary">
          No project budgets found.
        </Typography>
      </Paper>
    );
  }

  return (
    <Grid container spacing={3}>
      {projects.map((project) => {
        const totalBudget = Number(project.budget ?? 0);
        const totalSpent = Number(project.spent ?? 0);
        const remaining = totalBudget - totalSpent;
        const progress = totalBudget === 0 ? 0 : (totalSpent / totalBudget) * 100;

        return (
          <Grid key={project._id} size={{ xs: 12, md: 6 }}>
            <Card elevation={3}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <AccountBalanceWalletIcon color="primary" sx={{ mr: 2 }} />
                  <Typography variant="h6">
                    {project.name || project.projectName || "Project"}
                  </Typography>
                </Box>

                <Typography sx={{ mb: 1 }}>
                  Total Budget: ₹{totalBudget.toLocaleString()}
                </Typography>

                <Typography sx={{ mb: 1 }}>
                  Spent: ₹{totalSpent.toLocaleString()}
                </Typography>

                <Typography sx={{ mb: 2 }}>
                  Remaining: ₹{remaining.toLocaleString()}
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={Math.min(Math.max(progress, 0), 100)}
                />

                <Typography variant="body2" sx={{ mt: 1 }}>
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
