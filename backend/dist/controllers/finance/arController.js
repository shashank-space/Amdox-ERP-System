"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createInvoice = exports.getInvoices = void 0;
const arService_1 = __importDefault(require("../../services/finance/arService"));
const getInvoices = async (req, res) => {
    const invoices = await arService_1.default.getInvoices();
    res.status(200).json({
        success: true,
        data: invoices,
    });
};
exports.getInvoices = getInvoices;
const createInvoice = async (req, res) => {
    const invoice = await arService_1.default.createInvoice(req.body);
    res.status(201).json({
        success: true,
        data: invoice,
    });
};
exports.createInvoice = createInvoice;
