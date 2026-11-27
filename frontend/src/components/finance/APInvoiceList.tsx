import { useEffect, useState } from "react";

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

import { getAPInvoices } from "../../services/financeService";

interface APInvoice {
  _id: string;
  vendor: string;
  invoiceNo: string;
  amount: number;
  dueDate: string;
  status: "Paid" | "Pending" | "Overdue";
}

const APInvoiceList = () => {
  const [invoices, setInvoices] = useState<APInvoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInvoices = async () => {
      try {
        const response = await getAPInvoices();
        setInvoices(response.data.data as unknown as APInvoice[]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadInvoices();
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
            sx={{ fontWeight: 600 }}
          >
            Accounts Payable
          </Typography>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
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
              </TableRow>
            </TableHead>

            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice._id}>
                  <TableCell>
                    {invoice.vendor}
                  </TableCell>

                  <TableCell>
                    {invoice.invoiceNo}
                  </TableCell>

                  <TableCell>
                    ₹{invoice.amount.toLocaleString()}
                  </TableCell>

                  <TableCell>
                    {invoice.dueDate}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={invoice.status}
                      color={
                        invoice.status === "Paid"
                          ? "success"
                          : invoice.status === "Pending"
                          ? "warning"
                          : "error"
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
  );
};

export default APInvoiceList;