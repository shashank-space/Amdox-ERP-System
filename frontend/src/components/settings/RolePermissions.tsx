import { useEffect, useState } from "react";

import {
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

  const loadRoles = async (): Promise<void> => {
    try {
      const data = (await authService.getRoles()) as Role[];
      setRoles(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await loadRoles();
    };

    void fetchData();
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

      alert("Permissions updated successfully.");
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