"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLedgerEntry = exports.getLedgerEntries = void 0;
const ledgerService_1 = __importDefault(require("../../services/finance/ledgerService"));
const getLedgerEntries = async (req, res) => {
    const entries = await ledgerService_1.default.getAllEntries();
    res.status(200).json({
        success: true,
        data: entries,
    });
};
exports.getLedgerEntries = getLedgerEntries;
const createLedgerEntry = async (req, res) => {
    const entry = await ledgerService_1.default.createEntry(req.body);
    res.status(201).json({
        success: true,
        data: entry,
    });
};
exports.createLedgerEntry = createLedgerEntry;
