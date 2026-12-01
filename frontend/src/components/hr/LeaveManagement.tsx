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
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { clearError } from "../../store/slices/authSlice";
import {
  applyLeaveRequest,
  approveLeaveRequest,
  clearHrError,
  fetchEmployees,
  fetchLeaves,
  rejectLeaveRequest,
  selectEmployees,
  selectLeaves,
} from "../../store/slices/hrSlice";

const formatEntityName = (entity: unknown): string => {
  if (!entity) return "-";
  if (typeof entity === "string") return entity;
  if (typeof entity === "object") {
    const obj = entity as {
      firstName?: string;
      lastName?: string;
      name?: string;
      email?: string;
      employeeCode?: string;
      _id?: string;
    };
    const fullName = `${obj.firstName ?? ""} ${obj.lastName ?? ""}`.trim();
    return fullName || obj.name || obj.email || obj.employeeCode || obj._id || "-";
  }
  return String(entity);
};

const formatDateVal = (val?: string) => {
  if (!val) return "-";
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? val : d.toLocaleDateString();
};

const LEAVE_TYPES = ["Casual", "Sick", "Paid", "Unpaid", "Maternity", "Paternity"];

const LeaveManagement = () => {
  const dispatch = useAppDispatch();

  const leaves = useAppSelector(selectLeaves);
  const employees = useAppSelector(selectEmployees);
  const { loading, error } = useAppSelector((state) => state.hr);

  const [applyOpen, setApplyOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    employeeId: "",
    leaveType: "Casual",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date().toISOString().split("T")[0],
    reason: "",
  });

  useEffect(() => {
    dispatch(clearError());
    dispatch(clearHrError());
    dispatch(fetchLeaves());
    dispatch(fetchEmployees());
  }, [dispatch]);

  const handleApplyLeave = async () => {
    if (!form.employeeId || !form.reason.trim()) {
      toast.error("Employee and reason are required");
      return;
    }

    try {
      setSubmitting(true);
      await dispatch(applyLeaveRequest(form)).unwrap();
      toast.success("Leave request submitted");
      setApplyOpen(false);
      setForm({
        employeeId: "",
        leaveType: "Casual",
        startDate: new Date().toISOString().split("T")[0],
        endDate: new Date().toISOString().split("T")[0],
        reason: "",
      });
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to apply for leave");
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await dispatch(approveLeaveRequest(id)).unwrap();
      toast.success("Leave approved");
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to approve leave");
    }
  };

  const handleReject = async (id: string) => {
    try {
      await dispatch(rejectLeaveRequest(id)).unwrap();
      toast.info("Leave rejected");
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to reject leave");
    }
  };

  if (loading && leaves.length === 0) {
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
              Leave Management
            </Typography>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setApplyOpen(true)}
            >
              Apply Leave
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
                    dispatch(fetchLeaves());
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
                  <TableCell>Leave Type</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>End Date</TableCell>
                  <TableCell>Reason</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Approved By</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {leaves.map((leave) => {
                  const row = leave as unknown as {
                    _id: string;
                    employeeId: unknown;
                    leaveType?: string;
                    type?: string;
                    startDate: string;
                    endDate: string;
                    reason: string;
                    status: string;
                    approvedBy?: unknown;
                  };
                  const statusUpper = String(row.status || "PENDING").toUpperCase();
                  const isPending = statusUpper === "PENDING";

                  return (
                    <TableRow key={row._id}>
                      <TableCell>{formatEntityName(row.employeeId)}</TableCell>
                      <TableCell>{row.leaveType ?? row.type ?? "-"}</TableCell>
                      <TableCell>{formatDateVal(row.startDate)}</TableCell>
                      <TableCell>{formatDateVal(row.endDate)}</TableCell>
                      <TableCell>{row.reason}</TableCell>
                      <TableCell>
                        <Chip
                          label={row.status}
                          color={
                            statusUpper === "APPROVED"
                              ? "success"
                              : statusUpper === "REJECTED"
                              ? "error"
                              : "warning"
                          }
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{formatEntityName(row.approvedBy)}</TableCell>
                      <TableCell align="center">
                        {isPending ? (
                          <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                            <Button
                              size="small"
                              variant="outlined"
                              color="success"
                              startIcon={<CheckIcon />}
                              onClick={() => void handleApprove(row._id)}
                            >
                              Approve
                            </Button>
                            <Button
                              size="small"
                              variant="outlined"
                              color="error"
                              startIcon={<CloseIcon />}
                              onClick={() => void handleReject(row._id)}
                            >
                              Reject
                            </Button>
                          </Box>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}

                {leaves.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} align="center">
                      <Typography color="text.secondary">
                        No leave requests found.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={applyOpen} onClose={() => setApplyOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Apply for Leave</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            select
            label="Employee"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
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

          <TextField
            select
            label="Leave Type"
            value={form.leaveType}
            onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
            fullWidth
          >
            {LEAVE_TYPES.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Start Date"
            type="date"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <TextField
            label="End Date"
            type="date"
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <TextField
            label="Reason"
            multiline
            rows={3}
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            fullWidth
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setApplyOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={submitting}
            onClick={() => void handleApplyLeave()}
          >
            {submitting ? "Submitting..." : "Submit Request"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default LeaveManagement;
