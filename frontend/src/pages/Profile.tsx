import { useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  useAppDispatch,
  useAppSelector,
} from "../store/hooks";

import { setUser } from "../store/slices/authSlice";

import { STORAGE_KEYS } from "../utils/constants";

const Profile = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector(
    (state) => state.auth.user
  );

  const [editOpen, setEditOpen] =
    useState(false);

  const [firstName, setFirstName] =
    useState(user?.firstName ?? "");

  const [lastName, setLastName] =
    useState(user?.lastName ?? "");

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const isActive = user?.isActive ?? true;

  const handleOpenEdit = () => {
    setFirstName(user?.firstName ?? "");
    setLastName(user?.lastName ?? "");
    setError("");
    setEditOpen(true);
  };

  const handleCloseEdit = () => {
    if (saving) return;

    setEditOpen(false);
    setError("");
  };

  const handleSaveProfile = async () => {
    try {
      setSaving(true);
      setError("");

      const token = localStorage.getItem(
        STORAGE_KEYS.TOKEN
      );

      if (!token) {
        throw new Error(
          "Authentication token not found"
        );
      }

      if (!firstName.trim()) {
        throw new Error(
          "First name cannot be empty"
        );
      }

      if (!lastName.trim()) {
        throw new Error(
          "Last name cannot be empty"
        );
      }

      const response = await fetch(
        "http://localhost:5000/api/users/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
          }),
        }
      );

      const contentType =
        response.headers.get("content-type");

      if (!contentType?.includes("application/json")) {
        const text = await response.text();

        console.error(
          "Server returned non-JSON response:",
          text
        );

        throw new Error(
          `Server returned ${response.status} instead of JSON`
        );
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message ||
            "Failed to update profile"
        );
      }

      if (!result.data) {
        throw new Error(
          "Updated user data was not returned by the server"
        );
      }

      // Update Redux state and localStorage
      dispatch(setUser(result.data));

      setEditOpen(false);
    } catch (error) {
      console.error(
        "Profile update error:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Failed to update profile"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      {/* PAGE HEADER */}
      <Typography
        component="h1"
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 1,
        }}
      >
        My Profile
      </Typography>

      <Typography
        component="p"
        variant="body1"
        color="text.secondary"
        sx={{
          mb: 4,
        }}
      >
        View and manage your account information.
      </Typography>

      <Grid container spacing={3}>
        {/* =====================================
            LEFT PROFILE CARD
        ====================================== */}
        <Grid
          size={{
            xs: 12,
            md: 4,
          }}
        >
          <Card
            elevation={3}
            sx={{
              borderRadius: 3,
              height: "100%",
            }}
          >
            <CardContent>
              <Stack
                spacing={2}
                sx={{
                  alignItems: "center",
                }}
              >
                {/* AVATAR */}
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    fontSize: 40,
                    bgcolor: "primary.main",
                  }}
                >
                  {user?.firstName
                    ? user.firstName
                        .charAt(0)
                        .toUpperCase()
                    : user?.email
                    ? user.email
                        .charAt(0)
                        .toUpperCase()
                    : "U"}
                </Avatar>

                {/* NAME */}
                <Typography
                  component="h2"
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                  }}
                >
                  {user?.firstName &&
                  user?.lastName
                    ? `${user.firstName} ${user.lastName}`
                    : user?.firstName ??
                      "User"}
                </Typography>

                {/* EMAIL */}
                <Typography
                  component="p"
                  variant="body1"
                  color="text.secondary"
                >
                  {user?.email ??
                    "Not Available"}
                </Typography>

                {/* STATUS */}
                <Chip
                  label={
                    isActive
                      ? "Active"
                      : "Inactive"
                  }
                  color={
                    isActive
                      ? "success"
                      : "error"
                  }
                />

                {/* EDIT BUTTON */}
                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleOpenEdit}
                >
                  Edit Profile
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* =====================================
            RIGHT INFORMATION CARD
        ====================================== */}
        <Grid
          size={{
            xs: 12,
            md: 8,
          }}
        >
          <Card
            elevation={3}
            sx={{
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Typography
                component="h2"
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                Personal Information
              </Typography>

              <Divider sx={{ mb: 3 }} />

              <Grid container spacing={3}>
                {/* FIRST NAME */}
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Typography
                    component="p"
                    variant="body2"
                    color="text.secondary"
                  >
                    First Name
                  </Typography>

                  <Typography
                    component="p"
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {user?.firstName ??
                      "Not Available"}
                  </Typography>
                </Grid>

                {/* LAST NAME */}
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Typography
                    component="p"
                    variant="body2"
                    color="text.secondary"
                  >
                    Last Name
                  </Typography>

                  <Typography
                    component="p"
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {user?.lastName ??
                      "Not Available"}
                  </Typography>
                </Grid>

                {/* EMAIL */}
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Typography
                    component="p"
                    variant="body2"
                    color="text.secondary"
                  >
                    Email
                  </Typography>

                  <Typography
                    component="p"
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {user?.email ??
                      "Not Available"}
                  </Typography>
                </Grid>

                {/* ROLE */}
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Typography
                    component="p"
                    variant="body2"
                    color="text.secondary"
                  >
                    Role
                  </Typography>

                  <Typography
                    component="p"
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      textTransform: "capitalize",
                    }}
                  >
                    {user?.role ??
                      "Not Available"}
                  </Typography>
                </Grid>

                {/* TENANT */}
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Typography
                    component="p"
                    variant="body2"
                    color="text.secondary"
                  >
                    Tenant
                  </Typography>

                  <Typography
                    component="p"
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    {user?.tenantId ??
                      "Not Available"}
                  </Typography>
                </Grid>

                {/* ACCOUNT STATUS */}
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Typography
                    component="p"
                    variant="body2"
                    color="text.secondary"
                  >
                    Account Status
                  </Typography>

                  <Box sx={{ mt: 1 }}>
                    <Chip
                      label={
                        isActive
                          ? "Active"
                          : "Inactive"
                      }
                      color={
                        isActive
                          ? "success"
                          : "error"
                      }
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* =====================================
          EDIT PROFILE DIALOG
      ====================================== */}
      <Dialog
        open={editOpen}
        onClose={handleCloseEdit}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          Edit Profile
        </DialogTitle>

        <DialogContent>
          <Stack
            spacing={3}
            sx={{
              mt: 1,
            }}
          >
            {/* ERROR MESSAGE */}
            {error && (
              <Typography
                component="p"
                color="error"
                variant="body2"
              >
                {error}
              </Typography>
            )}

            {/* FIRST NAME */}
            <TextField
              fullWidth
              label="First Name"
              value={firstName}
              disabled={saving}
              onChange={(event) =>
                setFirstName(
                  event.target.value
                )
              }
            />

            {/* LAST NAME */}
            <TextField
              fullWidth
              label="Last Name"
              value={lastName}
              disabled={saving}
              onChange={(event) =>
                setLastName(
                  event.target.value
                )
              }
            />

            {/* EMAIL */}
            <TextField
              fullWidth
              label="Email"
              value={user?.email ?? ""}
              disabled
            />

            {/* ROLE */}
            <TextField
              fullWidth
              label="Role"
              value={user?.role ?? ""}
              disabled
            />
          </Stack>
        </DialogContent>

        <DialogActions
          sx={{
            p: 2,
          }}
        >
          <Button
            onClick={handleCloseEdit}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSaveProfile}
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : "Save Changes"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Profile;