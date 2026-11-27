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

import AddIcon from "@mui/icons-material/Add";

import {
  useAppDispatch,
  useAppSelector,
} from "../../store/hooks";

import {
  fetchLeaves,
  selectLeaves,
} from "../../store/slices/hrSlice";

const LeaveManagement = () => {
  const dispatch = useAppDispatch();

  const leaves = useAppSelector(selectLeaves);

  const { loading, error } = useAppSelector(
    (state) => state.hr
  );

  useEffect(() => {
    dispatch(fetchLeaves());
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
            Leave Management
          </Typography>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
          >
            Apply Leave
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
                  Leave Type
                </TableCell>

                <TableCell>
                  Start Date
                </TableCell>

                <TableCell>
                  End Date
                </TableCell>

                <TableCell>
                  Reason
                </TableCell>

                <TableCell>
                  Status
                </TableCell>

                <TableCell>
                  Approved By
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {leaves.map((leave) => (
                <TableRow key={leave._id}>
                  <TableCell>
                    {leave.employeeId}
                  </TableCell>

                  <TableCell>
                    {leave.type}
                  </TableCell>

                  <TableCell>
                    {leave.startDate}
                  </TableCell>

                  <TableCell>
                    {leave.endDate}
                  </TableCell>

                  <TableCell>
                    {leave.reason}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={leave.status}
                      color={
                        leave.status ===
                        "Approved"
                          ? "success"
                          : leave.status ===
                            "Rejected"
                          ? "error"
                          : "warning"
                      }
                      size="small"
                    />
                  </TableCell>

                  <TableCell>
                    {leave.approvedBy ?? "-"}
                  </TableCell>
                </TableRow>
              ))}

              {leaves.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    align="center"
                  >
                    <Typography
                      color="text.secondary"
                    >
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
  );
};

export default LeaveManagement;