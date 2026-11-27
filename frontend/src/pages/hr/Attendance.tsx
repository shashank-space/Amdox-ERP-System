import { Box, Typography } from "@mui/material";

import AttendanceTracker from "../../components/hr/AttendanceTracker";

const Attendance = () => {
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
        Attendance
      </Typography>

      <AttendanceTracker />
    </Box>
  );
};

export default Attendance;