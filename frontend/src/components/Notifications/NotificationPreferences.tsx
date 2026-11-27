import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  FormControlLabel,
  Grid,
  Switch,
  Typography,
} from "@mui/material";

import {
  getNotificationPreferences,
  updateNotificationPreferences,
} from "../../services/notificationService";

interface Preferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  system: boolean;
}

const NotificationPreferences = () => {
  const [preferences, setPreferences] =
    useState<Preferences>({
      email: false,
      sms: false,
      push: true,
      system: true,
    });

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const response =
          await getNotificationPreferences();

        setPreferences(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadPreferences();
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, checked } = event.target;

    setPreferences((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSave = async () => {
    try {
      await updateNotificationPreferences(
        preferences
      );

      alert("Preferences Updated");
    } catch (error) {
      console.error(error);
    }
  };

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
    <Card elevation={3}>
      <CardContent>

        <Typography
          variant="h5"
          sx={{
            mb: 3,
            fontWeight: 600,
          }}
        >
          Notification Preferences
        </Typography>

        <Grid
          container
          spacing={2}
        >

          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={preferences.email}
                  name="email"
                  onChange={handleChange}
                />
              }
              label="Email Notifications"
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={preferences.sms}
                  name="sms"
                  onChange={handleChange}
                />
              }
              label="SMS Notifications"
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={preferences.push}
                  name="push"
                  onChange={handleChange}
                />
              }
              label="Push Notifications"
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <FormControlLabel
              control={
                <Switch
                  checked={preferences.system}
                  name="system"
                  onChange={handleChange}
                />
              }
              label="System Notifications"
            />
          </Grid>

        </Grid>

        <Box
          sx={{
            mt: 4,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <Button
            variant="contained"
            onClick={handleSave}
          >
            Save Preferences
          </Button>
        </Box>

      </CardContent>
    </Card>
  );
};

export default NotificationPreferences;