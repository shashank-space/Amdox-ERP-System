"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
class MLService {
    baseUrl = process.env.ML_SERVICE_URL ||
        "http://localhost:8000";
    async forecastDemand(data) {
        const response = await axios_1.default.post(`${this.baseUrl}/forecast`, data);
        return response.data;
    }
    async predictInventory(data) {
        const response = await axios_1.default.post(`${this.baseUrl}/inventory`, data);
        return response.data;
    }
}
exports.default = new MLService();
