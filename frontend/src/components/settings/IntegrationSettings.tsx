import { useState } from "react";
import { toast } from "react-toastify";

import {
  Box,
  Button,
  Card,
  CardContent,
  FormControlLabel,
  Grid,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

const IntegrationSettings = () => {
  const [settings, setSettings] = useState({
    smtpHost: "",
    smtpPort: "587",
    awsRegion: "ap-south-1",
    keycloakUrl: "",
    redisHost: "localhost",
    redisPort: "6379",
    enableEmail: true,
    enableRedis: true,
    enableAWS: true,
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
    toast.success("Integration settings saved");
  };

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
          Integration Settings
        </Typography>

        <Grid
          container
          spacing={3}
        >
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <TextField
              fullWidth
              label="SMTP Host"
              name="smtpHost"
              value={settings.smtpHost}
              onChange={handleChange}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <TextField
              fullWidth
              label="SMTP Port"
              name="smtpPort"
              value={settings.smtpPort}
              onChange={handleChange}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <TextField
              fullWidth
              label="AWS Region"
              name="awsRegion"
              value={settings.awsRegion}
              onChange={handleChange}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <TextField
              fullWidth
              label="Keycloak URL"
              name="keycloakUrl"
              value={settings.keycloakUrl}
              onChange={handleChange}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <TextField
              fullWidth
              label="Redis Host"
              name="redisHost"
              value={settings.redisHost}
              onChange={handleChange}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <TextField
              fullWidth
              label="Redis Port"
              name="redisPort"
              value={settings.redisPort}
              onChange={handleChange}
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
            }}
          >
            <FormControlLabel
              control={
                <Switch
                  checked={settings.enableEmail}
                  name="enableEmail"
                  onChange={handleChange}
                />
              }
              label="Enable Email Service"
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
            }}
          >
            <FormControlLabel
              control={
                <Switch
                  checked={settings.enableRedis}
                  name="enableRedis"
                  onChange={handleChange}
                />
              }
              label="Enable Redis"
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
            }}
          >
            <FormControlLabel
              control={
                <Switch
                  checked={settings.enableAWS}
                  name="enableAWS"
                  onChange={handleChange}
                />
              }
              label="Enable AWS Services"
            />
          </Grid>

          <Grid
            size={{
              xs: 12,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <Button
                variant="contained"
                onClick={handleSave}
              >
                Save Settings
              </Button>
            </Box>
          </Grid>

        </Grid>

      </CardContent>
    </Card>
  );
};

export default IntegrationSettings;