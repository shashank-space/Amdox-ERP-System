import { useState } from "react";

import { Box, Tab, Tabs, Typography } from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import TuneIcon from "@mui/icons-material/Tune";

import NotificationCenter from "../components/Notifications/NotificationCenter";
import NotificationPreferences from "../components/Notifications/NotificationPreferences";

export default function Notifications() {
  const [tab, setTab] = useState(0);

  return (
    <Box>
      <Typography
        component="h1"
        variant="h4"
        sx={{ fontWeight: 700, mb: 0.5 }}
      >
        Notifications
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        View recent alerts and configure your notification delivery channels.
      </Typography>

      <Tabs
        value={tab}
        onChange={(_, next: number) => setTab(next)}
        sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}
      >
        <Tab
          icon={<NotificationsActiveIcon fontSize="small" />}
          iconPosition="start"
          label="Inbox"
        />
        <Tab
          icon={<TuneIcon fontSize="small" />}
          iconPosition="start"
          label="Preferences"
        />
      </Tabs>

      {tab === 0 ? <NotificationCenter /> : <NotificationPreferences />}
    </Box>
  );
}