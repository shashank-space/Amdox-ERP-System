import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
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

import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import AddIcon from "@mui/icons-material/Add";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import {
  createForecast,
  getForecasts,
  predictDemand,
} from "../../services/forecastingService";

interface ForecastItem {
  _id: string;
  sku: string;
  forecastDate: string;
  predictedDemand: number;
  confidenceScore: number;
}

const Forecasting = () => {
  const [forecasts, setForecasts] = useState<ForecastItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [predicting, setPredicting] = useState(false);

  const [sku, setSku] = useState("SKU-1001");
  const [averageSales, setAverageSales] = useState("120");
  const [growthRate, setGrowthRate] = useState("15");

  const [manualOpen, setManualOpen] = useState(false);
  const [manualForm, setManualForm] = useState({
    sku: "",
    predictedDemand: "",
    confidenceScore: "85",
    forecastDate: new Date().toISOString().split("T")[0],
  });

  const loadForecasts = async () => {
    try {
      const response = await getForecasts();
      const raw = response.data?.data ?? response.data;
      setForecasts(Array.isArray(raw) ? (raw as ForecastItem[]) : []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load forecasts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const response = await getForecasts();
        const raw = response.data?.data ?? response.data;
        if (active) {
          setForecasts(Array.isArray(raw) ? (raw as ForecastItem[]) : []);
        }
      } catch (error) {
        console.error(error);
        if (active) toast.error("Failed to load forecasts");
      } finally {
        if (active) setLoading(false);
      }
    };

    void init();
    return () => {
      active = false;
    };
  }, []);

  const handlePredictDemand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sku.trim()) {
      toast.error("Please enter a SKU");
      return;
    }

    try {
      setPredicting(true);
      await predictDemand({
        sku: sku.trim(),
        averageSales: Number(averageSales) || 0,
        growthRate: Number(growthRate) || 15,
      });
      toast.success(`Demand forecast generated for ${sku.trim()}`);
      await loadForecasts();
    } catch (error) {
      console.error(error);
      toast.error("Failed to run demand prediction");
    } finally {
      setPredicting(false);
    }
  };

  const handleCreateManual = async () => {
    if (!manualForm.sku.trim()) {
      toast.error("SKU is required");
      return;
    }

    try {
      await createForecast({
        sku: manualForm.sku.trim(),
        predictedDemand: Number(manualForm.predictedDemand) || 0,
        confidenceScore: Number(manualForm.confidenceScore) || 85,
        forecastDate: manualForm.forecastDate || undefined,
      });
      toast.success("Forecast saved");
      setManualOpen(false);
      setManualForm({
        sku: "",
        predictedDemand: "",
        confidenceScore: "85",
        forecastDate: new Date().toISOString().split("T")[0],
      });
      await loadForecasts();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save forecast");
    }
  };

  const avgConfidence =
    forecasts.length > 0
      ? Math.round(
          forecasts.reduce((acc, f) => acc + Number(f.confidenceScore ?? 0), 0) /
            forecasts.length
        )
      : 0;

  const totalPredictedUnits = forecasts.reduce(
    (acc, f) => acc + Number(f.predictedDemand ?? 0),
    0
  );

  return (
    <Box sx={{ p: 3, minHeight: "100vh", bgcolor: "#f5f7fb" }}>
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
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Demand Forecasting
        </Typography>

        <Button
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={() => setManualOpen(true)}
        >
          Add Manual Forecast
        </Button>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Total Forecasts</Typography>
            <Typography variant="h4" color="primary" sx={{ mt: 1 }}>
              {forecasts.length}
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Total Predicted Units</Typography>
            <Typography variant="h4" color="success.main" sx={{ mt: 1 }}>
              {totalPredictedUnits.toLocaleString()}
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Avg. Confidence</Typography>
            <Typography variant="h4" color="info.main" sx={{ mt: 1 }}>
              {avgConfidence}%
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      <Card elevation={3} sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Run AI Demand Prediction
          </Typography>

          <Box component="form" onSubmit={handlePredictDemand}>
            <Grid container spacing={2} sx={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  fullWidth
                  label="Item SKU"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  required
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Avg Monthly Sales (Units)"
                  value={averageSales}
                  onChange={(e) => setAverageSales(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 2 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Growth (%)"
                  value={growthRate}
                  onChange={(e) => setGrowthRate(e.target.value)}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 3 }}>
                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  disabled={predicting}
                  startIcon={<AutoGraphIcon />}
                >
                  {predicting ? "Running..." : "Run Prediction"}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {forecasts.length > 0 && (
            <Card elevation={3} sx={{ mb: 4 }}>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                  Predicted Demand by SKU
                </Typography>
                <Box sx={{ width: "100%", height: 280 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={forecasts.slice(0, 10)}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="sku" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="predictedDemand" fill="#1976d2" name="Predicted Demand" />
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          )}

          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                Forecast History
              </Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>SKU</TableCell>
                      <TableCell>Forecast Date</TableCell>
                      <TableCell>Predicted Demand</TableCell>
                      <TableCell>Confidence Score</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {forecasts.map((item) => (
                      <TableRow key={item._id}>
                        <TableCell>{item.sku}</TableCell>
                        <TableCell>
                          {item.forecastDate
                            ? new Date(item.forecastDate).toLocaleDateString()
                            : "-"}
                        </TableCell>
                        <TableCell>
                          {Number(item.predictedDemand ?? 0).toLocaleString()} units
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={`${item.confidenceScore ?? 0}%`}
                            color={
                              (item.confidenceScore ?? 0) >= 85
                                ? "success"
                                : "warning"
                            }
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                    {forecasts.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} align="center">
                          <Typography color="text.secondary">
                            No forecasts yet. Run a prediction above to generate one.
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </>
      )}

      <Dialog open={manualOpen} onClose={() => setManualOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Add Manual Forecast</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            label="SKU"
            value={manualForm.sku}
            onChange={(e) => setManualForm({ ...manualForm, sku: e.target.value })}
            fullWidth
            required
          />
          <TextField
            label="Predicted Demand (Units)"
            type="number"
            value={manualForm.predictedDemand}
            onChange={(e) =>
              setManualForm({ ...manualForm, predictedDemand: e.target.value })
            }
            fullWidth
          />
          <TextField
            label="Confidence (%)"
            type="number"
            value={manualForm.confidenceScore}
            onChange={(e) =>
              setManualForm({ ...manualForm, confidenceScore: e.target.value })
            }
            fullWidth
          />
          <TextField
            label="Forecast Date"
            type="date"
            value={manualForm.forecastDate}
            onChange={(e) =>
              setManualForm({ ...manualForm, forecastDate: e.target.value })
            }
            fullWidth
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setManualOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => void handleCreateManual()}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Forecasting;
