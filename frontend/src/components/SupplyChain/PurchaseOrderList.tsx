import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
 TableRow,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import { getPurchaseOrders } from "../../services/supplyChainService";

interface PurchaseOrder {
  _id: string;
  poNumber: string;
  vendor: string;
  orderDate: string;
  totalAmount: number;
  status: "Pending" | "Approved" | "Completed";
}

const PurchaseOrderList = () => {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const response = await getPurchaseOrders();
        setOrders(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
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
    <Card elevation={3}>
      <CardContent>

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
            Purchase Orders
          </Typography>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
          >
            Create Purchase Order
          </Button>
        </Box>

        <TableContainer component={Paper}>
          <Table>

            <TableHead>
              <TableRow>
                <TableCell>PO Number</TableCell>
                <TableCell>Vendor</TableCell>
                <TableCell>Order Date</TableCell>
                <TableCell>Total Amount</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>
                    {order.poNumber}
                  </TableCell>

                  <TableCell>
                    {order.vendor}
                  </TableCell>

                  <TableCell>
                    {order.orderDate}
                  </TableCell>

                  <TableCell>
                    ₹{order.totalAmount.toLocaleString()}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={order.status}
                      color={
                        order.status === "Completed"
                          ? "success"
                          : order.status === "Approved"
                          ? "info"
                          : "warning"
                      }
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </TableContainer>

      </CardContent>
    </Card>
  );
};

export default PurchaseOrderList;