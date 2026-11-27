"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Payroll_1 = __importDefault(require("../../models/hr/Payroll"));
const baseRepository_1 = require("../baseRepository");
class PayrollRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(Payroll_1.default);
    }
    async findByEmployee(employeeId) {
        return Payroll_1.default.find({ employeeId });
    }
    async findByMonth(month, year) {
        return Payroll_1.default.find({
            month,
            year,
        });
    }
}
exports.default = new PayrollRepository();
