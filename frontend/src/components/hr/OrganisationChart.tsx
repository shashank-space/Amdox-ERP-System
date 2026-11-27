import { useEffect } from "react";

import {
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Paper,
  Typography,
  Box,
} from "@mui/material";

import {
  useAppDispatch,
  useAppSelector,
} from "../../store/hooks";

import {
  fetchDepartments,
  selectDepartments,
} from "../../store/slices/hrSlice";

const OrganisationChart = () => {
  const dispatch = useAppDispatch();

  const departments = useAppSelector(
    selectDepartments
  );

  const { loading, error } = useAppSelector(
    (state) => state.hr
  );

  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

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

  if (error) {
    return (
      <Box sx={{ mt: 4 }}>
        <Typography color="error">
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <Card elevation={3}>
      <CardContent>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
            mb: 3,
          }}
        >
          Organisation Chart
        </Typography>

        <Grid container spacing={3}>
          {departments.map((department) => (
            <Grid
              key={department._id}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
              }}
            >
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  textAlign: "center",
                  height: "100%",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700 }}
                >
                  {department.name}
                </Typography>

                <Typography
                  sx={{
                    mt: 2,
                    color: "text.secondary",
                  }}
                >
                  Department Code
                </Typography>

                <Typography sx={{ fontWeight: 600 }}>
                  {department.code}
                </Typography>

                <Typography
                  sx={{
                    mt: 2,
                    color: "text.secondary",
                  }}
                >
                  Manager ID
                </Typography>

                <Typography sx={{ fontWeight: 600 }}>
                  {department.managerId ?? "-"}
                </Typography>

                <Typography
                  sx={{
                    mt: 2,
                    color: "text.secondary",
                  }}
                >
                  Description
                </Typography>

                <Typography variant="body2">
                  {department.description ??
                    "No description available"}
                </Typography>
              </Paper>
            </Grid>
          ))}

          {departments.length === 0 && (
            <Grid size={{ xs: 12 }}>
              <Paper
                sx={{
                  p: 4,
                  textAlign: "center",
                }}
              >
                <Typography color="text.secondary">
                  No departments found.
                </Typography>
              </Paper>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default OrganisationChart;