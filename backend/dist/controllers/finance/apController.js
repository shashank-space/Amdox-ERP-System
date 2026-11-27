"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPayment = exports.getPayments = void 0;
const apService_1 = __importDefault(require("../../services/finance/apService"));
const getPayments = async (req, res) => {
    const payments = await apService_1.default.getPayments();
    res.status(200).json({
        success: true,
        data: payments,
    });
};
exports.getPayments = getPayments;
const createPayment = async (req, res) => {
    const payment = await apService_1.default.createPayment(req.body);
    res.status(201).json({
        success: true,
        data: payment,
    });
};
exports.createPayment = createPayment;
