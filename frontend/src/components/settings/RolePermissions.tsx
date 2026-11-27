import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Stack,
  Typography,
} from "@mui/material";

import authService from "../../services/authService";

interface Permission {
  name: string;
  enabled: boolean;
}

interface Role {
  _id: string;
  name: string;
  permissions: Permission[];
}

const RolePermissions = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      try {
        const res = (await authService.getRoles()) as
          | Role[]
          | { data?: Role[] };
        const roleList = Array.isArray(res) ? res : (res?.data ?? []);
        if (mounted) {
          setRoles(Array.isArray(roleList) ? roleList : []);
        }
      } catch (err) {
        console.error(err);
        if (mounted) {
          setError("Failed to load roles and permissions.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    void fetchData();

    return () => {
      mounted = false;
    };
  }, []);

  const handlePermissionChange = (
    roleIndex: number,
    permissionIndex: number
  ) => {
    setRoles((prev) =>
      prev.map((role, index) =>
        index === roleIndex
          ? {
              ...role,
              permissions: role.permissions.map((permission, idx) =>
                idx === permissionIndex
                  ? {
                      ...permission,
                      enabled: !permission.enabled,
                    }
                  : permission
              ),
            }
          : role
      )
    );
  };

  const handleSave = async (role: Role) => {
    try {
      await authService.updateRolePermissions(
        role._id,
        role.permissions
      );

      toast.success("Permissions updated successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update permissions");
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

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (roles.length === 0) {
    return (
      <Card elevation={3}>
        <CardContent>
          <Typography color="text.secondary">
            No roles configured yet.
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Stack spacing={3}>
      {roles.map((role, roleIndex) => (
        <Card key={role._id} elevation={3}>
          <CardContent>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 2,
              }}
            >
              {role.name}
            </Typography>

            <Stack spacing={1}>
              {role.permissions.map(
                (permission, permissionIndex) => (
                  <FormControlLabel
                    key={permission.name}
                    control={
                      <Checkbox
                        checked={permission.enabled}
                        onChange={() =>
                          handlePermissionChange(
                            roleIndex,
                            permissionIndex
                          )
                        }
                      />
                    }
                    label={permission.name}
                  />
                )
              )}
            </Stack>

            <Button
              variant="contained"
              sx={{ mt: 3 }}
              onClick={() => handleSave(role)}
            >
              Save Permissions
            </Button>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
};

export default RolePermissions;