import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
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

import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";

import {
  getCurrencyRates,
} from "../../services/financeService";

interface CurrencyRate {
  _id: string;
  currency: string;
  code: string;
  rate: number;
  updatedAt: string;
}

const CurrencyExchange = () => {
  const [currencies, setCurrencies] = useState<
    CurrencyRate[]
  >([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCurrencies = async () => {
      try {
        const response =
          await getCurrencyRates();

        setCurrencies(response.data.data as unknown as CurrencyRate[]);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadCurrencies();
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
            sx={{
              fontWeight: 600,
            }}
          >
            Currency Exchange
          </Typography>

          <Button
            variant="contained"
            startIcon={
              <CurrencyExchangeIcon />
            }
          >
            Refresh Rates
          </Button>
        </Box>

        <Grid
          container
          spacing={3}
          sx={{ mb: 4 }}
        >
          <Grid
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6">
                Supported Currencies
              </Typography>

              <Typography
                variant="h4"
                color="primary"
                sx={{ mt: 2 }}
              >
                {currencies.length}
              </Typography>
            </Paper>
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6">
                Base Currency
              </Typography>

              <Typography
                variant="h4"
                color="success.main"
                sx={{ mt: 2 }}
              >
                INR
              </Typography>
            </Paper>
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 4,
            }}
          >
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6">
                Last Updated
              </Typography>

              <Typography
                variant="body1"
                sx={{ mt: 2 }}
              >
                {currencies.length > 0
                  ? currencies[0].updatedAt
                  : "-"}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <TableContainer component={Paper}>
          <Table>

            <TableHead>
              <TableRow>
                <TableCell>
                  Currency
                </TableCell>

                <TableCell>
                  Code
                </TableCell>

                <TableCell>
                  Exchange Rate
                </TableCell>

                <TableCell>
                  Updated At
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {currencies.map(
                (currency) => (
                  <TableRow
                    key={currency._id}
                  >
                    <TableCell>
                      {currency.currency}
                    </TableCell>

                    <TableCell>
                      {currency.code}
                    </TableCell>

                    <TableCell>
                      {currency.rate}
                    </TableCell>

                    <TableCell>
                      {currency.updatedAt}
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>

          </Table>
        </TableContainer>

      </CardContent>
    </Card>
  );
};

export default CurrencyExchange;