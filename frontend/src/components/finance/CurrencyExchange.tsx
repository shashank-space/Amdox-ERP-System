import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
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
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";

import {
  getCurrencyRates,
  updateCurrencyRate,
} from "../../services/financeService";

interface CurrencyRateItem {
  _id: string;
  currency?: string;
  name?: string;
  code: string;
  rate?: number;
  exchangeRate?: number;
  updatedAt?: string;
}

const CurrencyExchange = () => {
  const [currencies, setCurrencies] = useState<CurrencyRateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    code: "",
    name: "",
    exchangeRate: "",
  });

  const loadCurrencies = async () => {
    try {
      const response = await getCurrencyRates();
      const raw = response.data?.data ?? response.data;
      setCurrencies(Array.isArray(raw) ? (raw as unknown as CurrencyRateItem[]) : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load currency rates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const response = await getCurrencyRates();
        const raw = response.data?.data ?? response.data;
        if (active) {
          setCurrencies(
            Array.isArray(raw) ? (raw as unknown as CurrencyRateItem[]) : []
          );
        }
      } catch (error) {
        console.error(error);
        if (active) toast.error("Failed to load currency rates");
      } finally {
        if (active) setLoading(false);
      }
    };

    void init();
    return () => {
      active = false;
    };
  }, []);

  const handleRefreshRates = async () => {
    try {
      setRefreshing(true);
      const response = await updateCurrencyRate({});
      const raw = response.data?.data;
      if (Array.isArray(raw)) {
        setCurrencies(raw as unknown as CurrencyRateItem[]);
      } else {
        await loadCurrencies();
      }
      toast.success("Exchange rates refreshed");
    } catch (error) {
      console.error(error);
      toast.error("Failed to refresh rates");
    } finally {
      setRefreshing(false);
    }
  };

  const handleSaveRate = async () => {
    if (!form.code.trim() || !form.exchangeRate) {
      toast.error("Currency code and rate are required");
      return;
    }

    try {
      await updateCurrencyRate({
        code: form.code.trim().toUpperCase(),
        name: form.name.trim() || form.code.trim().toUpperCase(),
        exchangeRate: Number(form.exchangeRate) || 1,
      });
      toast.success("Currency rate saved");
      setOpen(false);
      setForm({ code: "", name: "", exchangeRate: "" });
      await loadCurrencies();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save currency rate");
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  const lastUpdated =
    currencies.length > 0 && currencies[0].updatedAt
      ? new Date(currencies[0].updatedAt).toLocaleString()
      : "-";

  return (
    <>
      <Card elevation={3}>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
              mb: 3,
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Currency Exchange
            </Typography>

            <Box sx={{ display: "flex", gap: 1.5 }}>
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={() => setOpen(true)}
              >
                Add / Update Rate
              </Button>
              <Button
                variant="contained"
                startIcon={<CurrencyExchangeIcon />}
                disabled={refreshing}
                onClick={() => void handleRefreshRates()}
              >
                {refreshing ? "Refreshing..." : "Refresh Rates"}
              </Button>
            </Box>
          </Box>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6">Supported Currencies</Typography>
                <Typography variant="h4" color="primary" sx={{ mt: 2 }}>
                  {currencies.length}
                </Typography>
              </Paper>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6">Base Currency</Typography>
                <Typography variant="h4" color="success.main" sx={{ mt: 2 }}>
                  INR
                </Typography>
              </Paper>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6">Last Updated</Typography>
                <Typography variant="body1" sx={{ mt: 2 }}>
                  {lastUpdated}
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Currency</TableCell>
                  <TableCell>Code</TableCell>
                  <TableCell>Exchange Rate</TableCell>
                  <TableCell>Updated At</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {currencies.map((currency) => (
                  <TableRow key={currency._id}>
                    <TableCell>
                      {currency.name || currency.currency || currency.code}
                    </TableCell>
                    <TableCell>{currency.code}</TableCell>
                    <TableCell>
                      {currency.exchangeRate ?? currency.rate ?? 1}
                    </TableCell>
                    <TableCell>
                      {currency.updatedAt
                        ? new Date(currency.updatedAt).toLocaleString()
                        : "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Add or Update Currency Rate</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            label="Code (e.g. USD)"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            fullWidth
            required
          />
          <TextField
            label="Currency Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            fullWidth
          />
          <TextField
            label="Exchange Rate (vs INR)"
            type="number"
            value={form.exchangeRate}
            onChange={(e) => setForm({ ...form, exchangeRate: e.target.value })}
            fullWidth
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => void handleSaveRate()}>
            Save Rate
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default CurrencyExchange;
