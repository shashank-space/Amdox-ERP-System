"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const forecastingController_1 = require("../../controllers/supplyChain/forecastingController");
const router = (0, express_1.Router)();
router.get("/", forecastingController_1.getForecasts);
router.post("/", forecastingController_1.createForecast);
router.post("/predict", forecastingController_1.predictDemand);
exports.default = router;
