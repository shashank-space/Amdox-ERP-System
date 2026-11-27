import { Card, Typography } from "@mui/material";

export default function Notifications() {
  return (
    <Card sx={{ p: 3 }}>
      <Typography variant="h4">
        Notifications
      </Typography>

      <Typography sx={{ mt: 2 }}>
        No new notifications.
      </Typography>
    </Card>
  );
}