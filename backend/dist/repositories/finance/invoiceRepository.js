"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Invoice_1 = __importDefault(require("../../models/finance/Invoice"));
const baseRepository_1 = require("../baseRepository");
class InvoiceRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(Invoice_1.default);
    }
    async findOverdueInvoices() {
        return Invoice_1.default.find({
            status: "OVERDUE",
        });
    }
}
exports.default = new InvoiceRepository();
