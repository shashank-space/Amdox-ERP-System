import { useEffect } from "react";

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

import AccessTimeIcon from "@mui/icons-material/AccessTime";

import {
  useAppDispatch,
  useAppSelector,
} from "../../store/hooks";

import {
  fetchAttendance,
  selectAttendance,
} from "../../store/slices/hrSlice";

const AttendanceTracker = () => {
  const dispatch = useAppDispatch();

  const attendance =
    useAppSelector(selectAttendance);

  const { loading, error } =
    useAppSelector((state) => state.hr);

  useEffect(() => {
    dispatch(fetchAttendance());
  }, [dispatch]);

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

  if (error) {
    return (
      <Box sx={{ mt: 4 }}>
        <Typography color="error">
          {error}
        </Typography>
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
            sx={{
              fontWeight: 600,
            }}
          >
            Attendance Tracker
          </Typography>

          <Button
            variant="contained"
            startIcon={<AccessTimeIcon />}
          >
            Mark Attendance
          </Button>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  Employee ID
                </TableCell>

                <TableCell>
                  Date
                </TableCell>

                <TableCell>
                  Check In
                </TableCell>

                <TableCell>
                  Check Out
                </TableCell>

                <TableCell>
                  Working Hours
                </TableCell>

                <TableCell>
                  Status
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {attendance.map((record) => (
                <TableRow key={record._id}>
                  <TableCell>
                    {record.employeeId}
                  </TableCell>

                  <TableCell>
                    {record.date}
                  </TableCell>

                  <TableCell>
                    {record.checkIn ?? "-"}
                  </TableCell>

                  <TableCell>
                    {record.checkOut ?? "-"}
                  </TableCell>

                  <TableCell>
                    {record.workingHours ?? "-"}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={record.status}
                      color={
                        record.status === "Present"
                          ? "success"
                          : record.status === "Absent"
                          ? "error"
                          : record.status === "Leave"
                          ? "warning"
                          : record.status ===
                            "Half Day"
                          ? "info"
                          : "primary"
                      }
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}

              {attendance.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    align="center"
                  >
                    <Typography
                      color="text.secondary"
                    >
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
  );
};

export default AttendanceTracker;