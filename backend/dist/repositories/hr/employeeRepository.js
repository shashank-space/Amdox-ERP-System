"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("../../models/hr/Employee"));
const baseRepository_1 = require("../baseRepository");
class EmployeeRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(Employee_1.default);
    }
    async findByEmployeeCode(employeeCode) {
        return Employee_1.default.findOne({ employeeCode });
    }
    async findByDepartment(department) {
        return Employee_1.default.find({ department });
    }
}
exports.default = new EmployeeRepository();
