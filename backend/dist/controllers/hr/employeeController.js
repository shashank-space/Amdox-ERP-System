"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEmployee = exports.updateEmployee = exports.createEmployee = exports.getEmployee = exports.getEmployees = void 0;
const employeeService_1 = __importDefault(require("../../services/hr/employeeService"));
const getEmployees = async (req, res) => {
    const employees = await employeeService_1.default.getAllEmployees();
    res.status(200).json({
        success: true,
        data: employees,
    });
};
exports.getEmployees = getEmployees;
const getEmployee = async (req, res) => {
    const employee = await employeeService_1.default.getEmployeeById(req.params.id);
    res.status(200).json({
        success: true,
        data: employee,
    });
};
exports.getEmployee = getEmployee;
const createEmployee = async (req, res) => {
    const employee = await employeeService_1.default.createEmployee(req.body);
    res.status(201).json({
        success: true,
        data: employee,
    });
};
exports.createEmployee = createEmployee;
const updateEmployee = async (req, res) => {
    const employee = await employeeService_1.default.updateEmployee(req.params.id, req.body);
    res.status(200).json({
        success: true,
        data: employee,
    });
};
exports.updateEmployee = updateEmployee;
const deleteEmployee = async (req, res) => {
    await employeeService_1.default.deleteEmployee(req.params.id);
    res.status(200).json({
        success: true,
        message: "Employee deleted",
    });
};
exports.deleteEmployee = deleteEmployee;
