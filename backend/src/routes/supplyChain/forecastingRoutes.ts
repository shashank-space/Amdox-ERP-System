import { Router } from "express";
import {
  getForecasts,
  createForecast,
  predictDemand,
} from "../../controllers/supplyChain/forecastingController";

const router = Router();

router.get("/", getForecasts);

router.post("/", createForecast);

router.post(
  "/predict",
  predictDemand
);

export default router;