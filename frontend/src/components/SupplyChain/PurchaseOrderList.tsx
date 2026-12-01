import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";

import {
  deletePurchaseOrder,
  getPurchaseOrders,
  updatePurchaseOrderStatus,
} from "../../services/supplyChainService";

interface VendorRef {
  vendorName?: string;
  vendorCode?: string;
}

interface PurchaseOrder {
  _id: string;
  poNumber: string;
  vendor?: string;
  vendorId?: string | VendorRef;
  orderDate?: string;
  totalAmount?: number;
  status: string;
}

interface PurchaseOrderListProps {
  refreshKey?: number;
  onCreateClick?: () => void;
}

const getVendorLabel = (order: PurchaseOrder): string => {
  if (order.vendor) return order.vendor;
  if (order.vendorId && typeof order.vendorId === "object") {
    return order.vendorId.vendorName || order.vendorId.vendorCode || "-";
  }
  return typeof order.vendorId === "string" ? order.vendorId : "-";
};

const PurchaseOrderList = ({
  refreshKey = 0,
  onCreateClick,
}: PurchaseOrderListProps) => {
  const [orders, setOrders] = useState<PurchaseOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const response = await getPurchaseOrders();
      setOrders(
        Array.isArray(response.data) ? (response.data as PurchaseOrder[]) : []
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to load purchase orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const response = await getPurchaseOrders();
        if (active) {
          setOrders(
            Array.isArray(response.data) ? (response.data as PurchaseOrder[]) : []
          );
        }
      } catch (error) {
        console.error(error);
        if (active) toast.error("Failed to load purchase orders");
      } finally {
        if (active) setLoading(false);
      }
    };

    void init();
    return () => {
      active = false;
    };
  }, [refreshKey]);

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await updatePurchaseOrderStatus(id, status);
      toast.success(`Purchase order marked as ${status}`);
      await loadOrders();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update purchase order");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deletePurchaseOrder(id);
      toast.success("Purchase order deleted");
      setOrders((prev) => prev.filter((o) => o._id !== id));
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete purchase order");
    }
  };

  const handleCreateButton = () => {
    if (onCreateClick) {
      onCreateClick();
      return;
    }
    const formEl = document.getElementById("po-create-form");
    formEl?.scrollIntoView({ behavior: "smooth" });
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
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
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Purchase Orders
          </Typography>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateButton}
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
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((order) => {
                const statusUpper = String(order.status || "DRAFT").toUpperCase();
                const dateText = order.orderDate
                  ? new Date(order.orderDate).toLocaleDateString()
                  : "-";

                return (
                  <TableRow key={order._id}>
                    <TableCell>{order.poNumber}</TableCell>
                    <TableCell>{getVendorLabel(order)}</TableCell>
                    <TableCell>{dateText}</TableCell>
                    <TableCell>
                      ₹{Number(order.totalAmount ?? 0).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={order.status}
                        color={
                          statusUpper === "RECEIVED" || statusUpper === "COMPLETED"
                            ? "success"
                            : statusUpper === "APPROVED"
                            ? "info"
                            : statusUpper === "CANCELLED"
                            ? "error"
                            : "warning"
                        }
                        size="small"
                      />
                    </TableCell>
                    <TableCell align="center">
                      {statusUpper !== "RECEIVED" && (
                        <Tooltip title="Mark Received">
                          <IconButton
                            color="success"
                            onClick={() =>
                              void handleStatusUpdate(order._id, "RECEIVED")
                            }
                          >
                            <CheckCircleIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                      <Tooltip title="Delete PO">
                        <IconButton
                          color="error"
                          onClick={() => void handleDelete(order._id)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })}

              {orders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <Typography color="text.secondary">
                      No purchase orders found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default PurchaseOrderList;
