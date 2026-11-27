"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Attendance_1 = __importDefault(require("../../models/hr/Attendance"));
const baseRepository_1 = require("../baseRepository");
class AttendanceRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(Attendance_1.default);
    }
    async findByEmployee(employeeId) {
        return Attendance_1.default.find({ employeeId });
    }
    async findByDate(date) {
        return Attendance_1.default.find({
            attendanceDate: date,
        });
    }
}
exports.default = new AttendanceRepository();
