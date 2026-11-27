import { useEffect, useState } from "react";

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

import { getPaymentRuns } from "../../services/financeService";

interface PaymentRun {
  _id: string;
  batchNo: string;
  paymentDate: string;
  totalPayments: number;
  totalAmount: number;
  status: "Completed" | "Processing" | "Pending";
}

const PaymentRun = () => {
  const [payments, setPayments] = useState<PaymentRun[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPayments = async () => {
      try {
        const response = await getPaymentRuns();
        setPayments((response.data.data ?? []) as unknown as PaymentRun[]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadPayments();
  }, []);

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

  const totalAmount = payments.reduce(
    (sum, payment) => sum + payment.totalAmount,
    0
  );

  return (
    <Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">
              Total Payment Runs
            </Typography>

            <Typography
              variant="h4"
              color="primary"
              sx={{ mt: 2 }}
            >
              {payments.length}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">
              Total Amount
            </Typography>

            <Typography
              variant="h4"
              color="success.main"
              sx={{ mt: 2 }}
            >
              ₹{totalAmount.toLocaleString()}
            </Typography>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">
              Completed
            </Typography>

            <Typography
              variant="h4"
              color="info.main"
              sx={{ mt: 2 }}
            >
              {
                payments.filter(
                  (payment) =>
                    payment.status === "Completed"
                ).length
              }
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
              Payment Runs
            </Typography>

            <Button
              variant="contained"
              startIcon={<PaymentsIcon />}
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
                    <TableCell>
                      {payment.batchNo}
                    </TableCell>

                    <TableCell>
                      {payment.paymentDate}
                    </TableCell>

                    <TableCell>
                      {payment.totalPayments}
                    </TableCell>

                    <TableCell>
                      ₹{payment.totalAmount.toLocaleString()}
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
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>

            </Table>
          </TableContainer>

        </CardContent>
      </Card>

    </Box>
  );
};

export default PaymentRun;