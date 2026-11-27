import { Box } from "@mui/material";

import RolePermissions from "../../components/settings/RolePermissions";

const Roles = () => {
  return (
    <Box
      sx={{
        p: 3,
        bgcolor: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <RolePermissions />
    </Box>
  );
};

export default Roles;