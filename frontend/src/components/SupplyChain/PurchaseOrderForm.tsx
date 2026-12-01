import { useState } from "react";
import { toast } from "react-toastify";

import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { createPurchaseOrder } from "../../services/supplyChainService";

interface PurchaseOrderFormProps {
  onCreated?: () => void;
}

const PurchaseOrderForm = ({ onCreated }: PurchaseOrderFormProps) => {
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    vendor: "",
    poNumber: "",
    orderDate: new Date().toISOString().split("T")[0],
    totalAmount: "",
    status: "DRAFT",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.vendor.trim()) {
      toast.error("Vendor name is required");
      return;
    }

    try {
      setSaving(true);
      await createPurchaseOrder({
        vendor: formData.vendor.trim(),
        poNumber: formData.poNumber.trim() || undefined,
        orderDate: formData.orderDate || undefined,
        totalAmount: Number(formData.totalAmount) || 0,
        status: formData.status,
      });
      toast.success("Purchase order created");

      setFormData({
        vendor: "",
        poNumber: "",
        orderDate: new Date().toISOString().split("T")[0],
        totalAmount: "",
        status: "DRAFT",
      });

      onCreated?.();
    } catch (error) {
      console.error(error);
      toast.error("Failed to create purchase order");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card elevation={3} id="po-create-form">
      <CardContent>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
          Create Purchase Order
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                required
                label="Vendor Name"
                name="vendor"
                value={formData.vendor}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="PO Number (optional)"
                name="poNumber"
                value={formData.poNumber}
                onChange={handleChange}
                placeholder="Auto-generated if left blank"
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                type="date"
                name="orderDate"
                label="Order Date"
                value={formData.orderDate}
                onChange={handleChange}
                slotProps={{ inputLabel: { shrink: true } }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                type="number"
                label="Total Amount"
                name="totalAmount"
                value={formData.totalAmount}
                onChange={handleChange}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                select
                fullWidth
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <MenuItem value="DRAFT">Draft</MenuItem>
                <MenuItem value="APPROVED">Approved</MenuItem>
                <MenuItem value="RECEIVED">Received</MenuItem>
                <MenuItem value="CANCELLED">Cancelled</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save Purchase Order"}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PurchaseOrderForm;
