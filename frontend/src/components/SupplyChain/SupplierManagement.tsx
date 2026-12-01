import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import PersonAddIcon from "@mui/icons-material/PersonAdd";

import { createVendor, getSuppliers } from "../../services/supplyChainService";

interface Supplier {
  _id: string;
  vendorName?: string;
  name?: string;
  vendorCode?: string;
  company?: string;
  email?: string;
  phone?: string;
  address?: string;
  status?: string;
}

const SupplierManagement = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    vendorName: "",
    vendorCode: "",
    email: "",
    phone: "",
    address: "",
    status: "ACTIVE" as "ACTIVE" | "INACTIVE",
  });

  const loadSuppliers = async () => {
    try {
      const response = await getSuppliers();
      setSuppliers(
        Array.isArray(response.data) ? (response.data as Supplier[]) : []
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to load suppliers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const response = await getSuppliers();
        if (active) {
          setSuppliers(
            Array.isArray(response.data) ? (response.data as Supplier[]) : []
          );
        }
      } catch (error) {
        console.error(error);
        if (active) toast.error("Failed to load suppliers");
      } finally {
        if (active) setLoading(false);
      }
    };

    void init();
    return () => {
      active = false;
    };
  }, []);

  const handleAddSupplier = async () => {
    if (!form.vendorName.trim()) {
      toast.error("Supplier name is required");
      return;
    }

    try {
      setSaving(true);
      await createVendor(form);
      toast.success("Supplier added successfully");
      setOpen(false);
      setForm({
        vendorName: "",
        vendorCode: "",
        email: "",
        phone: "",
        address: "",
        status: "ACTIVE",
      });
      await loadSuppliers();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add supplier");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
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
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Supplier Management
        </Typography>

        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={() => setOpen(true)}
        >
          Add Supplier
        </Button>
      </Box>

      {suppliers.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography color="text.secondary">
            No suppliers found. Click "Add Supplier" to register a supplier.
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {suppliers.map((supplier) => {
            const displayName =
              supplier.vendorName || supplier.name || supplier.company || "Supplier";
            const statusUpper = String(supplier.status || "ACTIVE").toUpperCase();

            return (
              <Grid key={supplier._id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <Avatar sx={{ mr: 2, width: 56, height: 56 }}>
                        {displayName.charAt(0).toUpperCase()}
                      </Avatar>

                      <Box>
                        <Typography variant="h6">{displayName}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {supplier.company || supplier.vendorCode || "Vendor"}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography>
                      <strong>Email:</strong> {supplier.email || "-"}
                    </Typography>
                    <Typography>
                      <strong>Phone:</strong> {supplier.phone || "-"}
                    </Typography>
                    <Typography>
                      <strong>Address:</strong> {supplier.address || "-"}
                    </Typography>

                    <Box sx={{ mt: 2 }}>
                      <Chip
                        label={supplier.status || "ACTIVE"}
                        color={statusUpper === "ACTIVE" ? "success" : "default"}
                        size="small"
                      />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Supplier</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            label="Supplier Name"
            value={form.vendorName}
            onChange={(e) => setForm({ ...form, vendorName: e.target.value })}
            fullWidth
            required
          />
          <TextField
            label="Supplier Code (optional)"
            value={form.vendorCode}
            onChange={(e) => setForm({ ...form, vendorCode: e.target.value })}
            fullWidth
            placeholder="Auto-generated if left blank"
          />
          <TextField
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            fullWidth
          />
          <TextField
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            fullWidth
          />
          <TextField
            label="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            fullWidth
          />
          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) =>
              setForm({
                ...form,
                status: e.target.value as "ACTIVE" | "INACTIVE",
              })
            }
            fullWidth
          >
            <MenuItem value="ACTIVE">ACTIVE</MenuItem>
            <MenuItem value="INACTIVE">INACTIVE</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={saving}
            onClick={() => void handleAddSupplier()}
          >
            {saving ? "Saving..." : "Save Supplier"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SupplierManagement;
