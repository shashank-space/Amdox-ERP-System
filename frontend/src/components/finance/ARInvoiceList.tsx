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

import AddIcon from "@mui/icons-material/Add";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import {
  createARInvoice,
  getARInvoices,
  updateARInvoiceStatus,
} from "../../services/financeService";

interface ARInvoice {
  _id: string;
  customer?: string;
  customerName?: string;
  invoiceNo?: string;
  invoiceNumber?: string;
  amount?: number;
  totalAmount?: number;
  dueDate?: string;
  invoiceDate?: string;
  status?: string;
}

const formatDateVal = (val?: string) => {
  if (!val) return "-";
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? val : d.toLocaleDateString();
};

const ARInvoiceList = () => {
  const [invoices, setInvoices] = useState<ARInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    customerName: "",
    invoiceNumber: "",
    totalAmount: "",
    dueDate: new Date().toISOString().split("T")[0],
    status: "SENT",
  });

  const loadInvoices = async () => {
    try {
      const response = await getARInvoices();
      const raw = response.data?.data ?? response.data;
      setInvoices(Array.isArray(raw) ? (raw as ARInvoice[]) : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load accounts receivable invoices");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const response = await getARInvoices();
        const raw = response.data?.data ?? response.data;
        if (active) {
          setInvoices(Array.isArray(raw) ? (raw as ARInvoice[]) : []);
        }
      } catch (error) {
        console.error(error);
        if (active) toast.error("Failed to load accounts receivable invoices");
      } finally {
        if (active) setLoading(false);
      }
    };

    void init();
    return () => {
      active = false;
    };
  }, []);

  const handleCreateInvoice = async () => {
    if (!form.customerName.trim() || !form.totalAmount) {
      toast.error("Customer name and amount are required");
      return;
    }

    try {
      setSaving(true);
      await createARInvoice({
        customerName: form.customerName.trim(),
        invoiceNumber: form.invoiceNumber.trim() || undefined,
        totalAmount: Number(form.totalAmount) || 0,
        dueDate: form.dueDate || undefined,
        status: form.status,
      });
      toast.success("Accounts Receivable invoice created");
      setOpen(false);
      setForm({
        customerName: "",
        invoiceNumber: "",
        totalAmount: "",
        dueDate: new Date().toISOString().split("T")[0],
        status: "SENT",
      });
      await loadInvoices();
    } catch (error) {
      console.error(error);
      toast.error("Failed to create receivable invoice");
    } finally {
      setSaving(false);
    }
  };

  const handleMarkPaid = async (id: string) => {
    try {
      await updateARInvoiceStatus(id, "PAID");
      toast.success("Invoice marked as Paid");
      await loadInvoices();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update invoice status");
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
    <>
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
              Accounts Receivable
            </Typography>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpen(true)}
            >
              New Invoice
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Customer</TableCell>
                  <TableCell>Invoice No</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {invoices.map((invoice) => {
                  const statusLabel = invoice.status || "SENT";
                  const statusUpper = statusLabel.toUpperCase();
                  const isPaid = statusUpper === "PAID";

                  return (
                    <TableRow key={invoice._id}>
                      <TableCell>
                        {invoice.customerName || invoice.customer || "-"}
                      </TableCell>
                      <TableCell>
                        {invoice.invoiceNumber || invoice.invoiceNo || "-"}
                      </TableCell>
                      <TableCell>
                        ₹
                        {Number(
                          invoice.totalAmount ?? invoice.amount ?? 0
                        ).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        {formatDateVal(invoice.dueDate || invoice.invoiceDate)}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={statusLabel}
                          color={
                            isPaid
                              ? "success"
                              : statusUpper === "OVERDUE"
                              ? "error"
                              : "warning"
                          }
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="center">
                        {!isPaid ? (
                          <Button
                            size="small"
                            variant="outlined"
                            color="success"
                            startIcon={<CheckCircleIcon />}
                            onClick={() => void handleMarkPaid(invoice._id)}
                          >
                            Mark Paid
                          </Button>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}

                {invoices.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      <Typography color="text.secondary">
                        No receivable invoices found.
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
        <DialogTitle>New Receivable Invoice</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            label="Customer Name"
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            fullWidth
            required
          />
          <TextField
            label="Invoice Number (optional)"
            value={form.invoiceNumber}
            onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })}
            fullWidth
            placeholder="Auto-generated if left blank"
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
            label="Due Date"
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            fullWidth
          >
            <MenuItem value="DRAFT">Draft</MenuItem>
            <MenuItem value="SENT">Sent</MenuItem>
            <MenuItem value="PAID">Paid</MenuItem>
            <MenuItem value="OVERDUE">Overdue</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={saving}
            onClick={() => void handleCreateInvoice()}
          >
            {saving ? "Saving..." : "Create Invoice"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ARInvoiceList;
