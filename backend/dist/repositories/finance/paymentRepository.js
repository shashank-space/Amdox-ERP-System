"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Payment_1 = __importDefault(require("../../models/finance/Payment"));
const baseRepository_1 = require("../baseRepository");
class PaymentRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(Payment_1.default);
    }
}
exports.default = new PaymentRepository();
