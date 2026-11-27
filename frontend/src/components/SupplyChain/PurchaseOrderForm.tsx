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

const PurchaseOrderForm = () => {
  const [formData, setFormData] = useState({
    vendor: "",
    poNumber: "",
    orderDate: "",
    totalAmount: "",
    status: "Pending",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      await createPurchaseOrder(formData);
      toast.success("Purchase order created");

      setFormData({
        vendor: "",
        poNumber: "",
        orderDate: "",
        totalAmount: "",
        status: "Pending",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to create purchase order");
    }
  };

  return (
    <Card elevation={3}>
      <CardContent>

        <Typography
          variant="h5"
          sx={{
            mb: 3,
            fontWeight: 600,
          }}
        >
          Create Purchase Order
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
        >
          <Grid
            container
            spacing={3}
          >
            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                label="Vendor"
                name="vendor"
                value={formData.vendor}
                onChange={handleChange}
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                label="PO Number"
                name="poNumber"
                value={formData.poNumber}
                onChange={handleChange}
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                type="date"
                name="orderDate"
                label="Order Date"
                value={formData.orderDate}
                onChange={handleChange}
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                fullWidth
                type="number"
                label="Total Amount"
                name="totalAmount"
                value={formData.totalAmount}
                onChange={handleChange}
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <TextField
                select
                fullWidth
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <MenuItem value="Pending">
                  Pending
                </MenuItem>

                <MenuItem value="Approved">
                  Approved
                </MenuItem>

                <MenuItem value="Completed">
                  Completed
                </MenuItem>
              </TextField>
            </Grid>

            <Grid
              size={{
                xs: 12,
              }}
            >
              <Button
                type="submit"
                variant="contained"
                size="large"
              >
                Save Purchase Order
              </Button>
            </Grid>

          </Grid>
        </Box>

      </CardContent>
    </Card>
  );
};

export default PurchaseOrderForm;