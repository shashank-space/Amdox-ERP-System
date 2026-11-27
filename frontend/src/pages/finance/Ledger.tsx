import { Box, Typography } from "@mui/material";
import GeneralLedger from "../../components/finance/GeneralLedger";

const Ledger = () => {
  return (
    <Box
      sx={{
        p: 3,
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 3,
          fontWeight: 700,
        }}
      >
        General Ledger
      </Typography>

      <GeneralLedger />
    </Box>
  );
};

export default Ledger;