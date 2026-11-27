"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.predictDemand = exports.createForecast = exports.getForecasts = void 0;
const forecastingService_1 = __importDefault(require("../../services/supplyChain/forecastingService"));
const mlService_1 = __importDefault(require("../../services/external/mlService"));
const getForecasts = async (req, res) => {
    const forecasts = await forecastingService_1.default.getForecasts();
    res.status(200).json({
        success: true,
        data: forecasts,
    });
};
exports.getForecasts = getForecasts;
const createForecast = async (req, res) => {
    const forecast = await forecastingService_1.default.createForecast(req.body);
    res.status(201).json({
        success: true,
        data: forecast,
    });
};
exports.createForecast = createForecast;
const predictDemand = async (req, res) => {
    const prediction = await mlService_1.default.forecastDemand(req.body);
    res.status(200).json({
        success: true,
        data: prediction,
    });
};
exports.predictDemand = predictDemand;
