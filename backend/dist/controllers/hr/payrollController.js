"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculatePayroll = void 0;
const payrollEngine_1 = __importDefault(require("../../services/hr/payrollEngine"));
const calculatePayroll = async (req, res) => {
    const { basicSalary, allowances, deductions, } = req.body;
    const netSalary = payrollEngine_1.default.calculateNetSalary(basicSalary, allowances, deductions);
    res.status(200).json({
        success: true,
        netSalary,
    });
};
exports.calculatePayroll = calculatePayroll;
