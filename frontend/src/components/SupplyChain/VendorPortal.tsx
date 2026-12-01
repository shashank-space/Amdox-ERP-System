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

import BusinessIcon from "@mui/icons-material/Business";

import { createVendor, getVendors } from "../../services/supplyChainService";

interface Vendor {
  _id: string;
  vendorCode?: string;
  vendorName?: string;
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  status?: string;
}

const VendorPortal = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    vendorCode: "",
    vendorName: "",
    email: "",
    phone: "",
    address: "",
    status: "ACTIVE" as "ACTIVE" | "INACTIVE",
  });

  const loadVendors = async () => {
    try {
      const response = await getVendors();
      setVendors(Array.isArray(response.data) ? (response.data as Vendor[]) : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load vendors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const response = await getVendors();
        if (active) {
          setVendors(Array.isArray(response.data) ? (response.data as Vendor[]) : []);
        }
      } catch (error) {
        console.error(error);
        if (active) toast.error("Failed to load vendors");
      } finally {
        if (active) setLoading(false);
      }
    };

    void init();
    return () => {
      active = false;
    };
  }, []);

  const handleAddVendor = async () => {
    if (!form.vendorName.trim()) {
      toast.error("Vendor name is required");
      return;
    }

    try {
      setSaving(true);
      await createVendor(form);
      toast.success("Vendor added successfully");
      setOpen(false);
      setForm({
        vendorCode: "",
        vendorName: "",
        email: "",
        phone: "",
        address: "",
        status: "ACTIVE",
      });
      await loadVendors();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add vendor");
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
          Vendor Portal
        </Typography>

        <Button
          variant="contained"
          startIcon={<BusinessIcon />}
          onClick={() => setOpen(true)}
        >
          Add Vendor
        </Button>
      </Box>

      {vendors.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography color="text.secondary">
            No vendors found. Click "Add Vendor" to create one.
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {vendors.map((vendor) => {
            const displayName =
              vendor.vendorName || vendor.name || vendor.company || "Vendor";
            const statusUpper = String(vendor.status || "ACTIVE").toUpperCase();

            return (
              <Grid key={vendor._id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card elevation={3}>
                  <CardContent>
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <Avatar sx={{ width: 56, height: 56, mr: 2 }}>
                        {displayName.charAt(0).toUpperCase()}
                      </Avatar>

                      <Box>
                        <Typography variant="h6">{displayName}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {vendor.vendorCode || vendor.company || "Supplier"}
                        </Typography>
                      </Box>
                    </Box>

                    <Paper variant="outlined" sx={{ p: 2 }}>
                      <Typography>
                        <strong>Email:</strong> {vendor.email || "-"}
                      </Typography>
                      <Typography>
                        <strong>Phone:</strong> {vendor.phone || "-"}
                      </Typography>
                      {vendor.address && (
                        <Typography>
                          <strong>Address:</strong> {vendor.address}
                        </Typography>
                      )}

                      <Box sx={{ mt: 2 }}>
                        <Chip
                          label={vendor.status || "ACTIVE"}
                          color={statusUpper === "ACTIVE" ? "success" : "default"}
                          size="small"
                        />
                      </Box>
                    </Paper>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Vendor</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            label="Vendor Name"
            value={form.vendorName}
            onChange={(e) => setForm({ ...form, vendorName: e.target.value })}
            fullWidth
            required
          />
          <TextField
            label="Vendor Code (optional)"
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
            onClick={() => void handleAddVendor()}
          >
            {saving ? "Saving..." : "Save Vendor"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default VendorPortal;
