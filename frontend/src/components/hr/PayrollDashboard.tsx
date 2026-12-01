import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Alert,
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
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearError } from "../../store/slices/authSlice";
import {
  clearHrError,
  fetchEmployees,
  fetchPayrolls,
  processPayrollRecord,
  selectEmployees,
  selectPayrolls,
  updatePayrollStatus,
} from "../../store/slices/hrSlice";

const formatEmployeeName = (emp: unknown): string => {
  if (!emp) return "-";
  if (typeof emp === "string") return emp;
  if (typeof emp === "object") {
    const obj = emp as {
      firstName?: string;
      lastName?: string;
      employeeCode?: string;
      _id?: string;
    };
    const fullName = `${obj.firstName ?? ""} ${obj.lastName ?? ""}`.trim();
    return fullName || obj.employeeCode || obj._id || "-";
  }
  return String(emp);
};

const PayrollDashboard = () => {
  const dispatch = useAppDispatch();

  const payrolls = useAppSelector(selectPayrolls);
  const employees = useAppSelector(selectEmployees);
  const { loading, error } = useAppSelector((state) => state.hr);

  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    employeeId: "",
    month: String(new Date().getMonth() + 1),
    year: String(new Date().getFullYear()),
    basicSalary: "0",
    allowances: "0",
    deductions: "0",
    bonus: "0",
    tax: "0",
    status: "PROCESSED",
  });

  useEffect(() => {
    dispatch(clearError());
    dispatch(clearHrError());
    dispatch(fetchPayrolls());
    dispatch(fetchEmployees());
  }, [dispatch]);

  const handleEmployeeSelect = (employeeId: string) => {
    const emp = employees.find((e) => e._id === employeeId) as
      | { salary?: number; basicSalary?: number }
      | undefined;
    const defaultSalary = emp?.basicSalary ?? emp?.salary ?? 0;
    setForm((prev) => ({
      ...prev,
      employeeId,
      basicSalary: String(defaultSalary),
    }));
  };

  const calculatedNet =
    (Number(form.basicSalary) || 0) +
    (Number(form.allowances) || 0) +
    (Number(form.bonus) || 0) -
    (Number(form.deductions) || 0) -
    (Number(form.tax) || 0);

  const handleProcessPayroll = async () => {
    if (!form.employeeId) {
      toast.error("Please select an employee");
      return;
    }

    try {
      setSubmitting(true);
      await dispatch(
        processPayrollRecord({
          employeeId: form.employeeId,
          month: Number(form.month) || 1,
          year: Number(form.year) || new Date().getFullYear(),
          basicSalary: Number(form.basicSalary) || 0,
          allowances: Number(form.allowances) || 0,
          deductions: Number(form.deductions) || 0,
          bonus: Number(form.bonus) || 0,
          tax: Number(form.tax) || 0,
          status: form.status,
        })
      ).unwrap();

      toast.success("Payroll processed successfully");
      setOpen(false);
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to process payroll");
    } finally {
      setSubmitting(false);
    }
  };

  const handleMarkPaid = async (id: string) => {
    try {
      await dispatch(updatePayrollStatus({ id, status: "PAID" })).unwrap();
      toast.success("Payroll marked as Paid");
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to update payroll status");
    }
  };

  if (loading && payrolls.length === 0) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const totalPayroll = payrolls.reduce(
    (sum, payroll) => sum + Number(payroll.netSalary ?? 0),
    0
  );

  const paidEmployees = payrolls.filter(
    (payroll) => String(payroll.status).toUpperCase() === "PAID"
  ).length;

  const pendingEmployees = payrolls.filter(
    (payroll) => String(payroll.status).toUpperCase() !== "PAID"
  ).length;

  return (
    <Box>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Total Payroll</Typography>
            <Typography variant="h4" color="primary" sx={{ mt: 2 }}>
              ₹{totalPayroll.toLocaleString()}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Paid Employees</Typography>
            <Typography variant="h4" color="success.main" sx={{ mt: 2 }}>
              {paidEmployees}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Pending / Processed</Typography>
            <Typography variant="h4" color="warning.main" sx={{ mt: 2 }}>
              {pendingEmployees}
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
              Payroll Dashboard
            </Typography>

            <Button
              variant="contained"
              startIcon={<PaymentsIcon />}
              onClick={() => setOpen(true)}
            >
              Process Payroll
            </Button>
          </Box>

          {error && (
            <Alert
              severity="error"
              sx={{ mb: 2 }}
              action={
                <Button
                  color="inherit"
                  size="small"
                  onClick={() => {
                    dispatch(clearHrError());
                    dispatch(fetchPayrolls());
                  }}
                >
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          )}

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Employee</TableCell>
                  <TableCell>Month</TableCell>
                  <TableCell>Year</TableCell>
                  <TableCell>Basic Salary</TableCell>
                  <TableCell>Allowances</TableCell>
                  <TableCell>Deductions</TableCell>
                  <TableCell>Net Salary</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {payrolls.map((payroll) => {
                  const statusUpper = String(payroll.status || "DRAFT").toUpperCase();
                  const isPaid = statusUpper === "PAID";

                  return (
                    <TableRow key={payroll._id}>
                      <TableCell>{formatEmployeeName(payroll.employeeId)}</TableCell>
                      <TableCell>{payroll.month}</TableCell>
                      <TableCell>{payroll.year}</TableCell>
                      <TableCell>
                        ₹{Number(payroll.basicSalary ?? 0).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        ₹{Number(payroll.allowances ?? 0).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        ₹{Number(payroll.deductions ?? 0).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        ₹{Number(payroll.netSalary ?? 0).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={payroll.status}
                          color={
                            isPaid
                              ? "success"
                              : statusUpper === "PROCESSED"
                              ? "info"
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
                            onClick={() => void handleMarkPaid(payroll._id)}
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

                {payrolls.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      <Typography color="text.secondary">
                        No payroll records found.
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
        <DialogTitle>Process Employee Payroll</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            select
            label="Employee"
            value={form.employeeId}
            onChange={(e) => handleEmployeeSelect(e.target.value)}
            fullWidth
            required
          >
            {employees.length === 0 ? (
              <MenuItem value="" disabled>
                No employees available — add an employee first
              </MenuItem>
            ) : (
              employees.map((emp) => (
                <MenuItem key={emp._id} value={emp._id}>
                  {emp.firstName} {emp.lastName} ({emp.email})
                </MenuItem>
              ))
            )}
          </TextField>

          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              label="Month (1-12)"
              type="number"
              value={form.month}
              onChange={(e) => setForm({ ...form, month: e.target.value })}
              fullWidth
            />
            <TextField
              label="Year"
              type="number"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              fullWidth
            />
          </Box>

          <TextField
            label="Basic Salary"
            type="number"
            value={form.basicSalary}
            onChange={(e) => setForm({ ...form, basicSalary: e.target.value })}
            fullWidth
          />
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              label="Allowances"
              type="number"
              value={form.allowances}
              onChange={(e) => setForm({ ...form, allowances: e.target.value })}
              fullWidth
            />
            <TextField
              label="Bonus"
              type="number"
              value={form.bonus}
              onChange={(e) => setForm({ ...form, bonus: e.target.value })}
              fullWidth
            />
          </Box>
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              label="Deductions"
              type="number"
              value={form.deductions}
              onChange={(e) => setForm({ ...form, deductions: e.target.value })}
              fullWidth
            />
            <TextField
              label="Tax"
              type="number"
              value={form.tax}
              onChange={(e) => setForm({ ...form, tax: e.target.value })}
              fullWidth
            />
          </Box>

          <TextField
            select
            label="Status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            fullWidth
          >
            <MenuItem value="DRAFT">DRAFT</MenuItem>
            <MenuItem value="PROCESSED">PROCESSED</MenuItem>
            <MenuItem value="PAID">PAID</MenuItem>
          </TextField>

          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Estimated Net Salary: ₹{calculatedNet.toLocaleString()}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={submitting}
            onClick={() => void handleProcessPayroll()}
          >
            {submitting ? "Processing..." : "Process & Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PayrollDashboard;
