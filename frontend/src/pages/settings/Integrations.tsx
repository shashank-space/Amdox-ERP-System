import { Box } from "@mui/material";

import IntegrationSettings from "../../components/settings/IntegrationSettings";

const Integrations = () => {
  return (
    <Box
      sx={{
        p: 3,
        bgcolor: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <IntegrationSettings />  
    </Box>
  );
};

export default Integrations;