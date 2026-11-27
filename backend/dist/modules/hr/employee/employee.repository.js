"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const employee_model_1 = __importDefault(require("./employee.model"));
class EmployeeRepository {
    async createEmployee(employeeData) {
        return employee_model_1.default.create(employeeData);
    }
    async getAllEmployees() {
        return employee_model_1.default.find();
    }
    async getEmployeeById(id) {
        return employee_model_1.default.findById(id);
    }
    async updateEmployee(id, employeeData) {
        return employee_model_1.default.findByIdAndUpdate(id, employeeData, {
            new: true,
        });
    }
    async deleteEmployee(id) {
        return employee_model_1.default.findByIdAndDelete(id);
    }
    async findByEmail(email) {
        return employee_model_1.default.findOne({ email });
    }
    async findByEmployeeId(employeeId) {
        return employee_model_1.default.findOne({ employeeId });
    }
}
exports.default = new EmployeeRepository();
