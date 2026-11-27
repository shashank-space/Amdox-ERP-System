"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const employeeRepository_1 = __importDefault(require("../../repositories/hr/employeeRepository"));
class EmployeeService {
    async getAllEmployees() {
        return employeeRepository_1.default.findAll();
    }
    async getEmployeeById(id) {
        return employeeRepository_1.default.findById(id);
    }
    async createEmployee(data) {
        return employeeRepository_1.default.create(data);
    }
    async updateEmployee(id, data) {
        return employeeRepository_1.default.update(id, data);
    }
    async deleteEmployee(id) {
        return employeeRepository_1.default.delete(id);
    }
}
exports.default = new EmployeeService();
