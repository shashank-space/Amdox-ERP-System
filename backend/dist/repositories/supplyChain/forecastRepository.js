"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Forecast_1 = __importDefault(require("../../models/supplyChain/Forecast"));
const baseRepository_1 = require("../baseRepository");
class ForecastRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(Forecast_1.default);
    }
    async findBySku(sku) {
        return Forecast_1.default.find({ sku });
    }
}
exports.default = new ForecastRepository();
