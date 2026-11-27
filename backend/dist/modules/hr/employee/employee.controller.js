"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const employee_service_1 = __importDefault(require("./employee.service"));
class EmployeeController {
    async createEmployee(req, res) {
        try {
            const employee = await employee_service_1.default.createEmployee(req.body);
            res.status(201).json({
                success: true,
                message: "Employee created successfully",
                data: employee,
            });
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Failed to create employee";
            res.status(400).json({
                success: false,
                message,
            });
        }
    }
    async getAllEmployees(req, res) {
        try {
            const employees = await employee_service_1.default.getAllEmployees();
            res.status(200).json({
                success: true,
                count: employees.length,
                data: employees,
            });
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Failed to fetch employees";
            res.status(500).json({
                success: false,
                message,
            });
        }
    }
    async getEmployeeById(req, res) {
        try {
            const employee = await employee_service_1.default.getEmployeeById(req.params.id);
            res.status(200).json({
                success: true,
                data: employee,
            });
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Employee not found";
            res.status(404).json({
                success: false,
                message,
            });
        }
    }
    async updateEmployee(req, res) {
        try {
            const employee = await employee_service_1.default.updateEmployee(req.params.id, req.body);
            res.status(200).json({
                success: true,
                message: "Employee updated successfully",
                data: employee,
            });
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Failed to update employee";
            res.status(400).json({
                success: false,
                message,
            });
        }
    }
    async deleteEmployee(req, res) {
        try {
            await employee_service_1.default.deleteEmployee(req.params.id);
            res.status(200).json({
                success: true,
                message: "Employee deleted successfully",
            });
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Failed to delete employee";
            res.status(404).json({
                success: false,
                message,
            });
        }
    }
}
exports.default = new EmployeeController();
