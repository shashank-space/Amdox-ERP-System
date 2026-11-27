import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Error = () => {
  const navigate = useNavigate();

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        bgcolor: "#f5f7fb",
        textAlign: "center",
        p: 3,
      }}
    >
      <Typography
        variant="h2"
        color="error"
        sx={{
          fontWeight: 700,
        }}
      >
        Oops!
      </Typography>

      <Typography
        variant="h4"
        sx={{
          mt: 2,
          fontWeight: 600,
        }}
      >
        Something Went Wrong
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{
          mt: 2,
          mb: 4,
          maxWidth: 500,
        }}
      >
        An unexpected error occurred while processing your request.
        Please try again or return to the dashboard.
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 2,
        }}
      >
        <Button
          variant="contained"
          onClick={handleRetry}
        >
          Retry
        </Button>

        <Button
          variant="outlined"
          onClick={() => navigate("/")}
        >
          Dashboard
        </Button>
      </Box>
    </Box>
  );
};

export default Error;