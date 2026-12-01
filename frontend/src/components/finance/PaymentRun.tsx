import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import PaymentsIcon from "@mui/icons-material/Payments";

import {
  getPaymentRuns,
  processPaymentRun,
} from "../../services/financeService";

interface PaymentRunItem {
  _id: string;
  batchNo: string;
  paymentDate: string;
  totalPayments: number;
  totalAmount: number;
  status: "Completed" | "Processing" | "Pending";
}

const PaymentRun = () => {
  const [payments, setPayments] = useState<PaymentRunItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    batchNo: "",
    paymentDate: new Date().toISOString().split("T")[0],
    totalPayments: "1",
    totalAmount: "",
    status: "Completed",
  });

  const loadPayments = async () => {
    try {
      const response = await getPaymentRuns();
      const raw = response.data?.data ?? response.data;
      setPayments(Array.isArray(raw) ? (raw as unknown as PaymentRunItem[]) : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load payment runs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const response = await getPaymentRuns();
        const raw = response.data?.data ?? response.data;
        if (active) {
          setPayments(
            Array.isArray(raw) ? (raw as unknown as PaymentRunItem[]) : []
          );
        }
      } catch (error) {
        console.error(error);
        if (active) toast.error("Failed to load payment runs");
      } finally {
        if (active) setLoading(false);
      }
    };

    void init();
    return () => {
      active = false;
    };
  }, []);

  const handleProcessPayments = async () => {
    if (!form.totalAmount) {
      toast.error("Total amount is required");
      return;
    }

    try {
      setSaving(true);
      await processPaymentRun({
        batchNo: form.batchNo.trim() || undefined,
        paymentDate: form.paymentDate || undefined,
        totalPayments: Number(form.totalPayments) || 1,
        totalAmount: Number(form.totalAmount) || 0,
        status: form.status,
      });
      toast.success("Payment batch processed successfully");
      setOpen(false);
      setForm({
        batchNo: "",
        paymentDate: new Date().toISOString().split("T")[0],
        totalPayments: "1",
        totalAmount: "",
        status: "Completed",
      });
      await loadPayments();
    } catch (error) {
      console.error(error);
      toast.error("Failed to process payments");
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

  const totalAmount = payments.reduce(
    (sum, payment) => sum + Number(payment.totalAmount ?? 0),
    0
  );

  return (
    <Box>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Total Payment Runs</Typography>
            <Typography variant="h4" color="primary" sx={{ mt: 2 }}>
              {payments.length}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Total Amount</Typography>
            <Typography variant="h4" color="success.main" sx={{ mt: 2 }}>
              ₹{totalAmount.toLocaleString()}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Completed</Typography>
            <Typography variant="h4" color="info.main" sx={{ mt: 2 }}>
              {payments.filter((payment) => payment.status === "Completed").length}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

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
              Payment Runs
            </Typography>

            <Button
              variant="contained"
              startIcon={<PaymentsIcon />}
              onClick={() => setOpen(true)}
            >
              Process Payments
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Batch No</TableCell>
                  <TableCell>Payment Date</TableCell>
                  <TableCell>Total Payments</TableCell>
                  <TableCell>Total Amount</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {payments.map((payment) => (
                  <TableRow key={payment._id}>
                    <TableCell>{payment.batchNo}</TableCell>
                    <TableCell>
                      {payment.paymentDate
                        ? new Date(payment.paymentDate).toLocaleDateString()
                        : "-"}
                    </TableCell>
                    <TableCell>{payment.totalPayments}</TableCell>
                    <TableCell>
                      ₹{Number(payment.totalAmount ?? 0).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={payment.status}
                        color={
                          payment.status === "Completed"
                            ? "success"
                            : payment.status === "Processing"
                            ? "info"
                            : "warning"
                        }
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}

                {payments.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      <Typography color="text.secondary">
                        No payment runs recorded yet.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Process Payment Run</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            label="Batch Number (optional)"
            value={form.batchNo}
            onChange={(e) => setForm({ ...form, batchNo: e.target.value })}
            fullWidth
            placeholder="Auto-generated if left blank"
          />
          <TextField
            label="Payment Date"
            type="date"
            value={form.paymentDate}
            onChange={(e) => setForm({ ...form, paymentDate: e.target.value })}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Total Payments Count"
            type="number"
            value={form.totalPayments}
            onChange={(e) => setForm({ ...form, totalPayments: e.target.value })}
            fullWidth
          />
          <TextField
            label="Total Amount"
            type="number"
            value={form.totalAmount}
            onChange={(e) => setForm({ ...form, totalAmount: e.target.value })}
            fullWidth
            required
          />
          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            fullWidth
          >
            <MenuItem value="Completed">Completed</MenuItem>
            <MenuItem value="Processing">Processing</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={saving}
            onClick={() => void handleProcessPayments()}
          >
            {saving ? "Processing..." : "Run Payment Batch"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PaymentRun;
