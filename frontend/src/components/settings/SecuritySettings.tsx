import { useState } from "react";
import { toast } from "react-toastify";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControlLabel,
  Grid,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

const SecuritySettings = () => {
  const [settings, setSettings] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: "30",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value, checked, type } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const handleSave = () => {
    if (
      settings.newPassword !==
      settings.confirmPassword
    ) {
      toast.error("Passwords do not match");
      return;
    }

    toast.success("Security settings updated");
  };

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
          Security Settings
        </Typography>

        <Grid
          container
          spacing={3}
        >
          <Grid
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <TextField
              fullWidth
              type="password"
              label="Current Password"
              name="currentPassword"
              value={settings.currentPassword}
              onChange={handleChange}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <TextField
              fullWidth
              type="password"
              label="New Password"
              name="newPassword"
              value={settings.newPassword}
              onChange={handleChange}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <TextField
              fullWidth
              type="password"
              label="Confirm Password"
              name="confirmPassword"
              value={settings.confirmPassword}
              onChange={handleChange}
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Typography
          variant="h6"
          sx={{ mb: 2 }}
        >
          Security Options
        </Typography>

        <FormControlLabel
          control={
            <Switch
              checked={settings.twoFactorAuth}
              name="twoFactorAuth"
              onChange={handleChange}
            />
          }
          label="Enable Two-Factor Authentication"
        />

        <FormControlLabel
          control={
            <Switch
              checked={settings.loginAlerts}
              name="loginAlerts"
              onChange={handleChange}
            />
          }
          label="Receive Login Alerts"
        />

        <Box sx={{ mt: 3 }}>
          <TextField
            label="Session Timeout (Minutes)"
            name="sessionTimeout"
            value={settings.sessionTimeout}
            onChange={handleChange}
            sx={{ width: 250 }}
          />
        </Box>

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
            Save Security Settings
          </Button>
        </Box>

      </CardContent>
    </Card>
  );
};

export default SecuritySettings;