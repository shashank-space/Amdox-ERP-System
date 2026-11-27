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
  Typography,
} from "@mui/material";

import PersonAddIcon from "@mui/icons-material/PersonAdd";

import { getSuppliers } from "../../services/supplyChainService";

interface Supplier {
  _id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  status: "Active" | "Inactive";
}

const SupplierManagement = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSuppliers = async () => {
      try {
        const response = await getSuppliers();
        setSuppliers(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadSuppliers();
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
          sx={{
            fontWeight: 600,
          }}
        >
          Supplier Management
        </Typography>

        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
        >
          Add Supplier
        </Button>
      </Box>

      <Grid container spacing={3}>
        {suppliers.map((supplier) => (
          <Grid
            key={supplier._id}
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
                      mr: 2,
                      width: 56,
                      height: 56,
                    }}
                  >
                    {supplier.name.charAt(0)}
                  </Avatar>

                  <Box>
                    <Typography variant="h6">
                      {supplier.name}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      {supplier.company}
                    </Typography>
                  </Box>
                </Box>

                <Typography>
                  <strong>Email:</strong>{" "}
                  {supplier.email}
                </Typography>

                <Typography>
                  <strong>Phone:</strong>{" "}
                  {supplier.phone}
                </Typography>

                <Typography>
                  <strong>Address:</strong>{" "}
                  {supplier.address}
                </Typography>

                <Box sx={{ mt: 2 }}>
                  <Chip
                    label={supplier.status}
                    color={
                      supplier.status === "Active"
                        ? "success"
                        : "default"
                    }
                  />
                </Box>

              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

    </Box>
  );
};

export default SupplierManagement;