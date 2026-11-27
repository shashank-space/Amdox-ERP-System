import { useEffect } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import PaymentsIcon from "@mui/icons-material/Payments";

import {
  useAppDispatch,
  useAppSelector,
} from "../../store/hooks";

import {
  fetchPayrolls,
  selectPayrolls,
} from "../../store/slices/hrSlice";

const PayrollDashboard = () => {
  const dispatch = useAppDispatch();

  const payrolls = useAppSelector(selectPayrolls);

  const { loading, error } = useAppSelector(
    (state) => state.hr
  );

  useEffect(() => {
    dispatch(fetchPayrolls());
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

  const totalPayroll = payrolls.reduce(
    (sum, payroll) => sum + payroll.netSalary,
    0
  );

  const paidEmployees = payrolls.filter(
    (payroll) => payroll.status === "Paid"
  ).length;

  const pendingEmployees = payrolls.filter(
    (payroll) => payroll.status === "Pending"
  ).length;

  return (
    <Box>
      <Grid
        container
        spacing={3}
        sx={{ mb: 4 }}
      >
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">
              Total Payroll
            </Typography>

            <Typography
              variant="h4"
              color="primary"
              sx={{ mt: 2 }}
            >
              ₹{totalPayroll.toLocaleString()}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">
              Paid Employees
            </Typography>

            <Typography
              variant="h4"
              color="success.main"
              sx={{ mt: 2 }}
            >
              {paidEmployees}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">
              Pending Payroll
            </Typography>

            <Typography
              variant="h4"
              color="warning.main"
              sx={{ mt: 2 }}
            >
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
            <Typography
              variant="h5"
              sx={{ fontWeight: 600 }}
            >
              Payroll Dashboard
            </Typography>

            <Button
              variant="contained"
              startIcon={<PaymentsIcon />}
            >
              Process Payroll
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
                    Month
                  </TableCell>

                  <TableCell>
                    Year
                  </TableCell>

                  <TableCell>
                    Basic Salary
                  </TableCell>

                  <TableCell>
                    Allowances
                  </TableCell>

                  <TableCell>
                    Deductions
                  </TableCell>

                  <TableCell>
                    Bonus
                  </TableCell>

                  <TableCell>
                    Tax
                  </TableCell>

                  <TableCell>
                    Net Salary
                  </TableCell>

                  <TableCell>
                    Status
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {payrolls.map((payroll) => (
                  <TableRow key={payroll._id}>
                    <TableCell>
                      {payroll.employeeId}
                    </TableCell>

                    <TableCell>
                      {payroll.month}
                    </TableCell>

                    <TableCell>
                      {payroll.year}
                    </TableCell>

                    <TableCell>
                      ₹
                      {payroll.basicSalary.toLocaleString()}
                    </TableCell>

                    <TableCell>
                      ₹
                      {payroll.allowances.toLocaleString()}
                    </TableCell>

                    <TableCell>
                      ₹
                      {payroll.deductions.toLocaleString()}
                    </TableCell>

                    <TableCell>
                      ₹
                      {payroll.bonus.toLocaleString()}
                    </TableCell>

                    <TableCell>
                      ₹
                      {payroll.tax.toLocaleString()}
                    </TableCell>

                    <TableCell>
                      ₹
                      {payroll.netSalary.toLocaleString()}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={payroll.status}
                        color={
                          payroll.status ===
                          "Paid"
                            ? "success"
                            : "warning"
                        }
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}

                {payrolls.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={10}
                      align="center"
                    >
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
    </Box>
  );
};

export default PayrollDashboard;