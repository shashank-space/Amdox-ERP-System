"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectLeave = exports.approveLeave = exports.applyLeave = exports.getLeaves = void 0;
const leaveService_1 = __importDefault(require("../../services/hr/leaveService"));
const getLeaves = async (req, res) => {
    const leaves = await leaveService_1.default.getAllLeaves();
    res.status(200).json({
        success: true,
        data: leaves,
    });
};
exports.getLeaves = getLeaves;
const applyLeave = async (req, res) => {
    const leave = await leaveService_1.default.applyLeave(req.body);
    res.status(201).json({
        success: true,
        data: leave,
    });
};
exports.applyLeave = applyLeave;
const approveLeave = async (req, res) => {
    const leave = await leaveService_1.default.approveLeave(req.params.id);
    res.status(200).json({
        success: true,
        data: leave,
    });
};
exports.approveLeave = approveLeave;
const rejectLeave = async (req, res) => {
    const leave = await leaveService_1.default.rejectLeave(req.params.id);
    res.status(200).json({
        success: true,
        data: leave,
    });
};
exports.rejectLeave = rejectLeave;
