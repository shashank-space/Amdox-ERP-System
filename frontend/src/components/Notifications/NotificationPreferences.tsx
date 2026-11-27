import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  FormControlLabel,
  Grid,
  Switch,
  Typography,
} from "@mui/material";

import {
  getNotificationPreferences,
  updateNotificationPreferences,
  type NotificationPreferencesData,
} from "../../services/notificationService";

const NotificationPreferences = () => {
  const [preferences, setPreferences] =
    useState<NotificationPreferencesData>({
      email: false,
      sms: false,
      push: true,
      system: true,
    });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadPreferences = async () => {
      try {
        const response = await getNotificationPreferences();
        if (mounted && response.data) {
          setPreferences(response.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void loadPreferences();

    return () => {
      mounted = false;
    };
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
      setSaving(true);
      await updateNotificationPreferences(preferences);
      toast.success("Notification preferences updated");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update preferences");
    } finally {
      setSaving(false);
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
            mb: 1,
            fontWeight: 600,
          }}
        >
          Notification Preferences
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          Choose how you want to receive alerts and updates.
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Grid container spacing={2}>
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
            disabled={saving}
            onClick={() => void handleSave()}
          >
            {saving ? "Saving..." : "Save Preferences"}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NotificationPreferences;