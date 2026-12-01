import api from "./api";

export const getForecasts = () => api.get("/supply-chain/forecasting");

export const createForecast = (data: {
  sku: string;
  forecastDate?: string;
  predictedDemand: number;
  confidenceScore?: number;
}) => api.post("/supply-chain/forecasting", data);

export const predictDemand = async (data: {
  sku: string;
  averageSales: number;
  growthRate?: number;
}) => {
  try {
    return await api.post("/supply-chain/forecasting/predict", data);
  } catch {
    // Fallback to calculating locally & saving via POST /supply-chain/forecasting
    const growth = Number(data.growthRate ?? 15);
    const predictedDemand = Math.round(
      Number(data.averageSales || 0) * (1 + growth / 100)
    );
    return api.post("/supply-chain/forecasting", {
      sku: data.sku,
      predictedDemand,
      confidenceScore: 86,
      forecastDate: new Date().toISOString(),
    });
  }
};

export const getDemandForecast = () => api.get("/supply-chain/forecasting");
export const getSalesForecast = () => api.get("/supply-chain/forecasting");
export const getInventoryForecast = () => api.get("/supply-chain/forecasting");
export const runForecast = (data: {
  sku: string;
  averageSales: number;
  growthRate?: number;
}) => predictDemand(data);
export const getForecastHistory = () => api.get("/supply-chain/forecasting");
