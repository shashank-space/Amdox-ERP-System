"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BudgetRepository = void 0;
const Budget_1 = __importDefault(require("../../models/project/Budget"));
class BudgetRepository {
    async create(data) {
        return await Budget_1.default.create(data);
    }
    async findById(id) {
        return await Budget_1.default.findById(id);
    }
    async findByProject(projectId) {
        return await Budget_1.default.findOne({ projectId });
    }
    async update(id, data) {
        return await Budget_1.default.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        });
    }
    async delete(id) {
        return await Budget_1.default.findByIdAndDelete(id);
    }
}
exports.BudgetRepository = BudgetRepository;
exports.default = new BudgetRepository();
