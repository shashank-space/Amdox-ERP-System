"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Leave_1 = __importDefault(require("../../models/hr/Leave"));
const baseRepository_1 = require("../baseRepository");
class LeaveRepository extends baseRepository_1.BaseRepository {
    constructor() {
        super(Leave_1.default);
    }
    async findByEmployee(employeeId) {
        return Leave_1.default.find({ employeeId });
    }
    async findPendingLeaves() {
        return Leave_1.default.find({
            status: "PENDING",
        });
    }
}
exports.default = new LeaveRepository();
