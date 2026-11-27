import { Box } from "@mui/material";

import UserManagement from "../../components/settings/UserManagement";

const Users = () => {
  return (
    <Box
      sx={{
        p: 3,
        bgcolor: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <UserManagement />
    </Box>
  );
};

export default Users;