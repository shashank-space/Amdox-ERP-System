"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const leaveRepository_1 = __importDefault(require("../../repositories/hr/leaveRepository"));
class LeaveService {
    async getAllLeaves() {
        return leaveRepository_1.default.findAll();
    }
    async applyLeave(data) {
        return leaveRepository_1.default.create(data);
    }
    async approveLeave(id) {
        return leaveRepository_1.default.update(id, {
            status: "APPROVED",
        });
    }
    async rejectLeave(id) {
        return leaveRepository_1.default.update(id, {
            status: "REJECTED",
        });
    }
}
exports.default = new LeaveService();
