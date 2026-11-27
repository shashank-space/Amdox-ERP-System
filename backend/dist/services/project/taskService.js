"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const taskRepository_1 = __importDefault(require("../../repositories/project/taskRepository"));
const projectRepository_1 = __importDefault(require("../../repositories/project/projectRepository"));
class TaskService {
    async createTask(data) {
        const project = await projectRepository_1.default.findById(data.projectId.toString());
        if (!project) {
            throw new Error("Project does not exist");
        }
        return await taskRepository_1.default.create(data);
    }
    async getTaskById(taskId) {
        const task = await taskRepository_1.default.findById(taskId);
        if (!task) {
            throw new Error("Task not found");
        }
        return task;
    }
    async getProjectTasks(projectId) {
        return await taskRepository_1.default.findByProject(projectId);
    }
    async updateTask(taskId, data) {
        const task = await taskRepository_1.default.update(taskId, data);
        if (!task) {
            throw new Error("Task not found");
        }
        return task;
    }
    async deleteTask(taskId) {
        const task = await taskRepository_1.default.delete(taskId);
        if (!task) {
            throw new Error("Task not found");
        }
        return task;
    }
}
exports.default = new TaskService();
