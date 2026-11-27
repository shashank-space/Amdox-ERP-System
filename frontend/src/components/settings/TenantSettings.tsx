import {
  useEffect,
  useState,
} from "react";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Snackbar,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import SaveIcon from "@mui/icons-material/Save";

import {
  getCurrentTenant,
  updateCurrentTenant,
} from "../../services/tenantService";

/* =========================================================
   FORM STATE
========================================================= */

interface FormState {
  companyName: string;
  email: string;
  phone: string;
  address: string;
  enableMultiTenant: boolean;
}

const initialForm: FormState = {
  companyName: "",
  email: "",
  phone: "",
  address: "",
  enableMultiTenant: true,
};

const TenantSettings = () => {
  const [form, setForm] =
    useState<FormState>(
      initialForm
    );

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState<string | null>(
      null
    );

  const [success, setSuccess] =
    useState<string | null>(
      null
    );

  /* =======================================================
     LOAD SETTINGS
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    const loadSettings =
      async () => {
        try {
          setLoading(true);
          setError(null);

          const response =
            await getCurrentTenant();

          if (cancelled) {
            return;
          }

          const tenant =
            response.data;

          if (!tenant) {
            throw new Error(
              "Tenant data not found"
            );
          }

          setForm({
            companyName:
              tenant.companyName ??
              "",

            email:
              tenant.email ?? "",

            phone:
              tenant.phone ?? "",

            address:
              tenant.address ?? "",

            enableMultiTenant:
              tenant.enableMultiTenant ??
              true,
          });
        } catch (err) {
          if (cancelled) {
            return;
          }

          console.error(
            "Failed to load tenant settings:",
            err
          );

          setError(
            "Failed to load tenant settings. Please try again."
          );
        } finally {
          if (!cancelled) {
            setLoading(false);
          }
        }
      };

    void loadSettings();

    return () => {
      cancelled = true;
    };
  }, []);

  /* =======================================================
     HANDLE INPUT
  ======================================================= */

  const handleChange = (
    field: keyof FormState,
    value: string | boolean
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  /* =======================================================
     SAVE SETTINGS
  ======================================================= */

  const handleSave =
    async () => {
      try {
        setSaving(true);
        setError(null);
        setSuccess(null);

        if (
          !form.companyName.trim()
        ) {
          setError(
            "Company name is required."
          );
          return;
        }

        if (
          form.email.trim() &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            form.email.trim()
          )
        ) {
          setError(
            "Please enter a valid email address."
          );
          return;
        }

        const response =
          await updateCurrentTenant(
            {
              companyName:
                form.companyName.trim(),

              email:
                form.email.trim(),

              phone:
                form.phone.trim(),

              address:
                form.address.trim(),

              enableMultiTenant:
                form.enableMultiTenant,
            }
          );

        const updatedTenant =
          response.data;

        if (updatedTenant) {
          setForm({
            companyName:
              updatedTenant.companyName ??
              "",

            email:
              updatedTenant.email ??
              "",

            phone:
              updatedTenant.phone ??
              "",

            address:
              updatedTenant.address ??
              "",

            enableMultiTenant:
              updatedTenant.enableMultiTenant ??
              true,
          });
        }

        setSuccess(
          "Tenant settings saved successfully."
        );
      } catch (err) {
        console.error(
          "Failed to save tenant settings:",
          err
        );

        setError(
          "Failed to save tenant settings. Please try again."
        );
      } finally {
        setSaving(false);
      }
    };

  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: 400,
          display: "flex",
          alignItems: "center",
          justifyContent:
            "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  /* =======================================================
     UI
  ======================================================= */

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1100,
        mx: "auto",
      }}
    >
      {/* =================================================
          TITLE
      ================================================= */}

      <Typography
        variant="h4"
        component="h1"
        sx={{
          mb: 3,
          fontWeight: 700,
          color: "#172554",
        }}
      >
        Tenant Settings
      </Typography>

      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
          }}
          onClose={() =>
            setError(null)
          }
        >
          {error}
        </Alert>
      )}

      {/* =================================================
          SETTINGS CARD
      ================================================= */}

      <Box
        sx={{
          backgroundColor:
            "#ffffff",

          borderRadius: 4,

          p: {
            xs: 3,
            md: 4,
          },

          boxShadow:
            "0 10px 30px rgba(15, 23, 42, 0.08)",
        }}
      >
        {/* =================================================
            FORM GRID
        ================================================= */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 3,
          }}
        >
          {/* COMPANY NAME */}

          <TextField
            fullWidth
            label="Company Name"
            value={form.companyName}
            onChange={(event) =>
              handleChange(
                "companyName",
                event.target.value
              )
            }
          />

          {/* EMAIL */}

          <TextField
            fullWidth
            label="Email"
            type="email"
            value={form.email}
            onChange={(event) =>
              handleChange(
                "email",
                event.target.value
              )
            }
          />

          {/* PHONE */}

          <TextField
            fullWidth
            label="Phone"
            value={form.phone}
            onChange={(event) =>
              handleChange(
                "phone",
                event.target.value
              )
            }
          />

          {/* ADDRESS */}

          <TextField
            fullWidth
            label="Address"
            value={form.address}
            onChange={(event) =>
              handleChange(
                "address",
                event.target.value
              )
            }
          />
        </Box>

        {/* =================================================
            MULTI TENANT
        ================================================= */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mt: 4,
          }}
        >
          <Switch
            checked={
              form.enableMultiTenant
            }
            onChange={(event) =>
              handleChange(
                "enableMultiTenant",
                event.target.checked
              )
            }
            color="primary"
            disabled={saving}
          />

          <Typography
            variant="body1"
            component="span"
            sx={{
              fontWeight: 500,
            }}
          >
            Enable Multi-Tenant
          </Typography>
        </Box>

        {/* =================================================
            SAVE BUTTON
        ================================================= */}

        <Box
          sx={{
            display: "flex",
            justifyContent:
              "flex-end",
            mt: 4,
          }}
        >
          <Button
            variant="contained"
            startIcon={
              saving ? (
                <CircularProgress
                  size={20}
                  color="inherit"
                />
              ) : (
                <SaveIcon />
              )
            }
            onClick={() => {
              void handleSave();
            }}
            disabled={saving}
            sx={{
              minWidth: 160,
              minHeight: 52,
              borderRadius: 2,
              fontWeight: 700,
              textTransform: "none",
            }}
          >
            {saving
              ? "Saving..."
              : "Save Settings"}
          </Button>
        </Box>
      </Box>

      {/* =================================================
          SUCCESS SNACKBAR
      ================================================= */}

      <Snackbar
        open={Boolean(success)}
        autoHideDuration={4000}
        onClose={() =>
          setSuccess(null)
        }
        message={success}
      />
    </Box>
  );
};

export default TenantSettings;