import { useEffect, useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

import BusinessIcon from "@mui/icons-material/Business";

import { getVendors } from "../../services/supplyChainService";

interface Vendor {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: "Active" | "Inactive";
}

const VendorPortal = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVendors = async () => {
      try {
        const response = await getVendors();
        setVendors(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadVendors();
  }, []);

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
    <Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: 600 }}
        >
          Vendor Portal
        </Typography>

        <Button
          variant="contained"
          startIcon={<BusinessIcon />}
        >
          Add Vendor
        </Button>
      </Box>

      <Grid container spacing={3}>
        {vendors.map((vendor) => (
          <Grid
            key={vendor._id}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
            }}
          >
            <Card elevation={3}>
              <CardContent>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      mr: 2,
                    }}
                  >
                    {vendor.name.charAt(0)}
                  </Avatar>

                  <Box>
                    <Typography
                      variant="h6"
                    >
                      {vendor.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      {vendor.company}
                    </Typography>
                  </Box>
                </Box>

                <Paper
                  variant="outlined"
                  sx={{ p: 2 }}
                >
                  <Typography>
                    <strong>Email:</strong>{" "}
                    {vendor.email}
                  </Typography>

                  <Typography>
                    <strong>Phone:</strong>{" "}
                    {vendor.phone}
                  </Typography>

                  <Box sx={{ mt: 2 }}>
                    <Chip
                      label={vendor.status}
                      color={
                        vendor.status === "Active"
                          ? "success"
                          : "default"
                      }
                    />
                  </Box>
                </Paper>

              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

    </Box>
  );
};

export default VendorPortal;