"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const attendanceRepository_1 = __importDefault(require("../../repositories/hr/attendanceRepository"));
class AttendanceService {
    async getAllAttendance() {
        return attendanceRepository_1.default.findAll();
    }
    async markAttendance(data) {
        return attendanceRepository_1.default.create(data);
    }
}
exports.default = new AttendanceService();
