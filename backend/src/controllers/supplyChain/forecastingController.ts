import { Request, Response } from "express";
import forecastingService from "../../services/supplyChain/forecastingService";
import mlService from "../../services/external/mlService";

export const getForecasts = async (
  req: Request,
  res: Response
) => {
  const forecasts =
    await forecastingService.getForecasts();

  res.status(200).json({
    success: true,
    data: forecasts,
  });
};

export const createForecast = async (
  req: Request,
  res: Response
) => {
  const forecast =
    await forecastingService.createForecast(
      req.body
    );

  res.status(201).json({
    success: true,
    data: forecast,
  });
};

export const predictDemand = async (
  req: Request,
  res: Response
) => {
  const prediction =
    await (mlService as any).predictDemand(
      req.body
    );

  res.status(200).json({
    success: true,
    data: prediction,
  });
};