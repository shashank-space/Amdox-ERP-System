import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

const MFASetup = () => {
  const [code, setCode] = useState("");
  const [enabled, setEnabled] = useState(false);

  // Replace with QR code from backend later
  const qrCode =
    "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=AMDox-ERP-MFA";

  const handleEnable = () => {
    if (code.length !== 6) {
      alert("Enter a valid 6-digit verification code.");
      return;
    }

    setEnabled(true);
    alert("Multi-Factor Authentication Enabled");
  };

  return (
    <Card
      elevation={3}
      sx={{
        maxWidth: 500,
        mx: "auto",
      }}
    >
      <CardContent>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            mb: 1,
          }}
        >
          Multi-Factor Authentication
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Scan the QR code using Google Authenticator,
          Microsoft Authenticator, or any TOTP app.
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 3,
          }}
        >
          <img
            src={qrCode}
            alt="MFA QR Code"
            width={220}
            height={220}
          />
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Stack spacing={2}>

          <TextField
            label="Verification Code"
            placeholder="123456"
            value={code}
            onChange={(e) =>
              setCode(e.target.value)
            }
            fullWidth
          />

          <Button
            variant="contained"
            size="large"
            onClick={handleEnable}
          >
            Enable MFA
          </Button>

        </Stack>

        {enabled && (
          <Alert
            severity="success"
            sx={{ mt: 3 }}
          >
            Multi-Factor Authentication has been enabled successfully.
          </Alert>
        )}

      </CardContent>
    </Card>
  );
};

export default MFASetup;