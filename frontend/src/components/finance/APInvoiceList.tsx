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
  createAPInvoice,
  getAPInvoices,
  updateAPInvoiceStatus,
} from "../../services/financeService";

interface APInvoice {
  _id: string;
  vendor?: string;
  vendorName?: string;
  invoiceNo?: string;
  invoiceNumber?: string;
  paymentNumber?: string;
  amount?: number;
  dueDate?: string;
  paymentDate?: string;
  status?: string;
}

const formatDateVal = (val?: string) => {
  if (!val) return "-";
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? val : d.toLocaleDateString();
};

const APInvoiceList = () => {
  const [invoices, setInvoices] = useState<APInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    vendorName: "",
    invoiceNumber: "",
    amount: "",
    dueDate: new Date().toISOString().split("T")[0],
    status: "Pending",
  });

  const loadInvoices = async () => {
    try {
      const response = await getAPInvoices();
      const raw = response.data?.data ?? response.data;
      setInvoices(Array.isArray(raw) ? (raw as APInvoice[]) : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load accounts payable invoices");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const response = await getAPInvoices();
        const raw = response.data?.data ?? response.data;
        if (active) {
          setInvoices(Array.isArray(raw) ? (raw as APInvoice[]) : []);
        }
      } catch (error) {
        console.error(error);
        if (active) toast.error("Failed to load accounts payable invoices");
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
    if (!form.vendorName.trim() || !form.amount) {
      toast.error("Vendor and amount are required");
      return;
    }

    try {
      setSaving(true);
      await createAPInvoice({
        vendorName: form.vendorName.trim(),
        invoiceNumber: form.invoiceNumber.trim() || undefined,
        amount: Number(form.amount) || 0,
        dueDate: form.dueDate || undefined,
        status: form.status,
      });
      toast.success("Accounts Payable invoice created");
      setOpen(false);
      setForm({
        vendorName: "",
        invoiceNumber: "",
        amount: "",
        dueDate: new Date().toISOString().split("T")[0],
        status: "Pending",
      });
      await loadInvoices();
    } catch (error) {
      console.error(error);
      toast.error("Failed to create payable invoice");
    } finally {
      setSaving(false);
    }
  };

  const handleMarkPaid = async (id: string) => {
    try {
      await updateAPInvoiceStatus(id, "Paid");
      toast.success("Marked as Paid");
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
              Accounts Payable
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
                  <TableCell>Vendor</TableCell>
                  <TableCell>Invoice No</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {invoices.map((invoice) => {
                  const statusLabel = invoice.status || "Pending";
                  const statusUpper = statusLabel.toUpperCase();
                  const isPaid = statusUpper === "PAID";

                  return (
                    <TableRow key={invoice._id}>
                      <TableCell>
                        {invoice.vendorName || invoice.vendor || "-"}
                      </TableCell>
                      <TableCell>
                        {invoice.invoiceNumber ||
                          invoice.invoiceNo ||
                          invoice.paymentNumber ||
                          "-"}
                      </TableCell>
                      <TableCell>
                        ₹{Number(invoice.amount ?? 0).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        {formatDateVal(invoice.dueDate || invoice.paymentDate)}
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
                        No payable invoices found.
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
        <DialogTitle>New Payable Invoice</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            label="Vendor Name"
            value={form.vendorName}
            onChange={(e) => setForm({ ...form, vendorName: e.target.value })}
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
            label="Amount"
            type="number"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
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
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Paid">Paid</MenuItem>
            <MenuItem value="Overdue">Overdue</MenuItem>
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

export default APInvoiceList;
