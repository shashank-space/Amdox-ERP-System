"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const employee_repository_1 = __importDefault(require("./employee.repository"));
class EmployeeService {
    async createEmployee(employeeData) {
        // Check duplicate employee ID
        const existingEmployeeId = await employee_repository_1.default.findByEmployeeId(employeeData.employeeId);
        if (existingEmployeeId) {
            throw new Error("Employee ID already exists");
        }
        // Check duplicate email
        const existingEmail = await employee_repository_1.default.findByEmail(employeeData.email);
        if (existingEmail) {
            throw new Error("Email already exists");
        }
        return employee_repository_1.default.createEmployee(employeeData);
    }
    async getAllEmployees() {
        return employee_repository_1.default.getAllEmployees();
    }
    async getEmployeeById(id) {
        const employee = await employee_repository_1.default.getEmployeeById(id);
        if (!employee) {
            throw new Error("Employee not found");
        }
        return employee;
    }
    async updateEmployee(id, employeeData) {
        const employee = await employee_repository_1.default.updateEmployee(id, employeeData);
        if (!employee) {
            throw new Error("Employee not found");
        }
        return employee;
    }
    async deleteEmployee(id) {
        const employee = await employee_repository_1.default.deleteEmployee(id);
        if (!employee) {
            throw new Error("Employee not found");
        }
        return employee;
    }
}
exports.default = new EmployeeService();
