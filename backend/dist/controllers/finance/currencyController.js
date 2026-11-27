"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCurrency = exports.getCurrencies = void 0;
const currencyService_1 = __importDefault(require("../../services/finance/currencyService"));
const getCurrencies = async (req, res) => {
    const currencies = await currencyService_1.default.getCurrencies();
    res.status(200).json({
        success: true,
        data: currencies,
    });
};
exports.getCurrencies = getCurrencies;
const createCurrency = async (req, res) => {
    const currency = await currencyService_1.default.createCurrency(req.body);
    res.status(201).json({
        success: true,
        data: currency,
    });
};
exports.createCurrency = createCurrency;
