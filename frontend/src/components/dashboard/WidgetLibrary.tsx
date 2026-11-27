import {
  Assignment,
  Business,
  CurrencyRupee,
  People,
} from "@mui/icons-material";

import {
  Box,
  Grid,
  Typography,
} from "@mui/material";

import MetricsCard from "./MetricsCard";


const WidgetLibrary = () => {
  return (
    <Box sx={{ width: "100%" }}>

      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          mb: 2,
        }}
      >
        Dashboard Metrics
      </Typography>


      <Grid
        container
        spacing={3}
      >

        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3,
          }}
        >

          <MetricsCard
            title="Employees"
            value={245}
            subtitle="+12 this month"
            icon={<People />}
            color="#1976d2"
          />

        </Grid>


        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3,
          }}
        >

          <MetricsCard
            title="Departments"
            value={12}
            subtitle="All Active"
            icon={<Business />}
            color="#2e7d32"
          />

        </Grid>


        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3,
          }}
        >

          <MetricsCard
            title="Projects"
            value={36}
            subtitle="8 In Progress"
            icon={<Assignment />}
            color="#ed6c02"
          />

        </Grid>


        <Grid
          size={{
            xs: 12,
            sm: 6,
            md: 3,
          }}
        >

          <MetricsCard
            title="Revenue"
            value="₹12.5M"
            subtitle="+18%"
            icon={<CurrencyRupee />}
            color="#9c27b0"
          />

        </Grid>

      </Grid>

    </Box>
  );
};


export default WidgetLibrary;