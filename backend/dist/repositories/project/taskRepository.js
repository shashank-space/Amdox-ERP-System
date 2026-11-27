"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskRepository = void 0;
const Task_1 = __importDefault(require("../../models/project/Task"));
class TaskRepository {
    async create(data) {
        return await Task_1.default.create(data);
    }
    async findById(id) {
        return await Task_1.default.findById(id);
    }
    async findByProject(projectId) {
        return await Task_1.default.find({ projectId })
            .populate("assigneeId")
            .sort({ createdAt: -1 });
    }
    async update(id, data) {
        return await Task_1.default.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        });
    }
    async delete(id) {
        return await Task_1.default.findByIdAndDelete(id);
    }
}
exports.TaskRepository = TaskRepository;
exports.default = new TaskRepository();
