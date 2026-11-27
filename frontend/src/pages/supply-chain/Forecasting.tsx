import { Box, Typography } from "@mui/material";

const Forecasting = () => {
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
        Forecasting
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
      >
        Forecasting dashboard and AI-based demand prediction
        will be displayed here.
      </Typography>
    </Box>
  );
};

export default Forecasting;