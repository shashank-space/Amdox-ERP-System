"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const forecastRepository_1 = __importDefault(require("../../repositories/supplyChain/forecastRepository"));
class ForecastingService {
    async getForecasts() {
        return forecastRepository_1.default.findAll();
    }
    async createForecast(data) {
        return forecastRepository_1.default.create(data);
    }
    async predictDemand(averageSales) {
        return Math.round(averageSales * 1.15);
    }
}
exports.default = new ForecastingService();
