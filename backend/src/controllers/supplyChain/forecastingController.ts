import { Request, Response, NextFunction } from "express";
import forecastingService from "../../services/supplyChain/forecastingService";
import mlService from "../../services/external/mlService";

export const getForecasts = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const forecasts = await forecastingService.getForecasts();

    res.status(200).json({
      success: true,
      data: forecasts,
    });
  } catch (error) {
    next(error);
  }
};

export const createForecast = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const sku = String(req.body.sku || req.body.itemId || "").trim();
    if (!sku) {
      res.status(400).json({
        success: false,
        message: "SKU is required",
      });
      return;
    }

    const forecast = await forecastingService.createForecast({
      sku,
      forecastDate: req.body.forecastDate || new Date(),
      predictedDemand: Number(req.body.predictedDemand ?? 0),
      confidenceScore: Number(req.body.confidenceScore ?? req.body.confidence ?? 85),
    });

    res.status(201).json({
      success: true,
      data: forecast,
    });
  } catch (error) {
    next(error);
  }
};

export const predictDemand = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const sku = String(req.body.sku || "SKU-DEFAULT").trim();
    const averageSales = Number(req.body.averageSales ?? req.body.historicalDemand ?? 100);
    const growthFactor = Number(req.body.growthRate ?? 15);

    let predictedDemand: number;
    let confidenceScore = 88;

    try {
      if (process.env.ML_SERVICE_URL) {
        const mlResult = await mlService.demandForecast({
          sku,
          averageSales,
          growthRate: growthFactor,
        });
        predictedDemand = Number(
          mlResult?.predictedDemand ??
            Math.round(averageSales * (1 + growthFactor / 100))
        );
        confidenceScore = Number(mlResult?.confidenceScore ?? 92);
      } else {
        predictedDemand = Math.round(averageSales * (1 + growthFactor / 100));
      }
    } catch {
      predictedDemand = await forecastingService.predictDemand(averageSales);
      confidenceScore = 84;
    }

    const forecast = await forecastingService.createForecast({
      sku,
      forecastDate: req.body.forecastDate || new Date(),
      predictedDemand,
      confidenceScore,
    });

    res.status(200).json({
      success: true,
      data: forecast,
    });
  } catch (error) {
    next(error);
  }
};
