"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markAttendance = exports.getAttendance = void 0;
const attendanceService_1 = __importDefault(require("../../services/hr/attendanceService"));
const getAttendance = async (req, res) => {
    const attendance = await attendanceService_1.default.getAllAttendance();
    res.status(200).json({
        success: true,
        data: attendance,
    });
};
exports.getAttendance = getAttendance;
const markAttendance = async (req, res) => {
    const record = await attendanceService_1.default.markAttendance(req.body);
    res.status(201).json({
        success: true,
        data: record,
    });
};
exports.markAttendance = markAttendance;
