import api from "./api";

export const getDemandForecast = () =>
  api.get("/forecasting/demand");

export const getSalesForecast = () =>
  api.get("/forecasting/sales");

export const getInventoryForecast = () =>
  api.get("/forecasting/inventory");

export const runForecast = (
  data: unknown
) =>
  api.post("/forecasting/run", data);

export const getForecastHistory = () =>
  api.get("/forecasting/history");