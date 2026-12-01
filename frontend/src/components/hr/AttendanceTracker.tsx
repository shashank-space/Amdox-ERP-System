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

import AccessTimeIcon from "@mui/icons-material/AccessTime";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  clearHrError,
  fetchAttendance,
  fetchEmployees,
  markAttendanceRecord,
  selectAttendance,
  selectEmployees,
} from "../../store/slices/hrSlice";
import { clearError } from "../../store/slices/authSlice";

const formatEmployeeLabel = (emp: unknown): string => {
  if (!emp) return "-";
  if (typeof emp === "string") return emp;
  if (typeof emp === "object") {
    const e = emp as { firstName?: string; lastName?: string; employeeCode?: string; _id?: string };
    const fullName = `${e.firstName ?? ""} ${e.lastName ?? ""}`.trim();
    return fullName || e.employeeCode || e._id || "-";
  }
  return String(emp);
};

const formatDateVal = (val?: string) => {
  if (!val) return "-";
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? val : d.toLocaleDateString();
};

const formatTimeVal = (val?: string) => {
  if (!val) return "-";
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? val : d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const AttendanceTracker = () => {
  const dispatch = useAppDispatch();
  const attendance = useAppSelector(selectAttendance);
  const employees = useAppSelector(selectEmployees);
  const { loading, error } = useAppSelector((state) => state.hr);

  const [markOpen, setMarkOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [markForm, setMarkForm] = useState({
    employeeId: "",
    date: new Date().toISOString().split("T")[0],
    checkIn: "09:00",
    checkOut: "18:00",
    status: "Present",
  });

  useEffect(() => {
    dispatch(clearError());
    dispatch(clearHrError());
    dispatch(fetchAttendance());
    dispatch(fetchEmployees());
  }, [dispatch]);

  const handleMarkAttendance = async () => {
    if (!markForm.employeeId) {
      toast.error("Please select an employee");
      return;
    }

    try {
      setSubmitting(true);
      await dispatch(markAttendanceRecord(markForm)).unwrap();
      toast.success("Attendance marked successfully");
      setMarkOpen(false);
    } catch (err) {
      toast.error(typeof err === "string" ? err : "Failed to mark attendance");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && attendance.length === 0) {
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
              Attendance Tracker
            </Typography>

            <Button
              variant="contained"
              startIcon={<AccessTimeIcon />}
              onClick={() => setMarkOpen(true)}
            >
              Mark Attendance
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
                    dispatch(fetchAttendance());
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
                  <TableCell>Date</TableCell>
                  <TableCell>Check In</TableCell>
                  <TableCell>Check Out</TableCell>
                  <TableCell>Working Hours</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {attendance.map((record) => {
                  const rawRecord = record as unknown as {
                    _id: string;
                    employeeId: unknown;
                    date?: string;
                    attendanceDate?: string;
                    checkIn?: string;
                    checkOut?: string;
                    workingHours?: number;
                    totalHours?: number;
                    status?: string;
                  };
                  const statusLabel = rawRecord.status || "Present";

                  return (
                    <TableRow key={rawRecord._id}>
                      <TableCell>{formatEmployeeLabel(rawRecord.employeeId)}</TableCell>
                      <TableCell>
                        {formatDateVal(rawRecord.attendanceDate ?? rawRecord.date)}
                      </TableCell>
                      <TableCell>{formatTimeVal(rawRecord.checkIn)}</TableCell>
                      <TableCell>{formatTimeVal(rawRecord.checkOut)}</TableCell>
                      <TableCell>
                        {rawRecord.totalHours ?? rawRecord.workingHours ?? "-"}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={statusLabel}
                          color={
                            statusLabel === "Present"
                              ? "success"
                              : statusLabel === "Absent"
                              ? "error"
                              : statusLabel === "Leave"
                              ? "warning"
                              : statusLabel === "Half Day"
                              ? "info"
                              : "primary"
                          }
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}

                {attendance.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      <Typography color="text.secondary">
                        No attendance records found.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={markOpen} onClose={() => setMarkOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Mark Attendance</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            select
            label="Employee"
            value={markForm.employeeId}
            onChange={(e) => setMarkForm({ ...markForm, employeeId: e.target.value })}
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
            label="Date"
            type="date"
            value={markForm.date}
            onChange={(e) => setMarkForm({ ...markForm, date: e.target.value })}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Check In Time"
            type="time"
            value={markForm.checkIn}
            onChange={(e) => setMarkForm({ ...markForm, checkIn: e.target.value })}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Check Out Time"
            type="time"
            value={markForm.checkOut}
            onChange={(e) => setMarkForm({ ...markForm, checkOut: e.target.value })}
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            select
            label="Status"
            value={markForm.status}
            onChange={(e) => setMarkForm({ ...markForm, status: e.target.value })}
            fullWidth
          >
            {["Present", "Absent", "Half Day", "Leave"].map((s) => (
              <MenuItem key={s} value={s}>
                {s}
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setMarkOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={submitting}
            onClick={() => void handleMarkAttendance()}
          >
            {submitting ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AttendanceTracker;
