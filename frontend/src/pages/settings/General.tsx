import { Box } from "@mui/material";

import TenantSettings from "../../components/settings/TenantSettings";

const General = () => {
  return (
    <Box
      sx={{
        p: 3,
        bgcolor: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <TenantSettings />
    </Box>
  );
};

export default General;