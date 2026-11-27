import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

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
        variant="h1"
        sx={{
          fontWeight: 700,
          color: "primary.main",
        }}
      >
        404
      </Typography>

      <Typography
        variant="h4"
        sx={{
          mt: 2,
          fontWeight: 600,
        }}
      >
        Page Not Found
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{
          mt: 2,
          mb: 4,
        }}
      >
        The page you are looking for does not exist.
      </Typography>

      <Button
        variant="contained"
        onClick={() => navigate("/")}
      >
        Go to Dashboard
      </Button>
    </Box>
  );
};

export default NotFound;