"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const taskService_1 = __importDefault(require("../../services/project/taskService"));
class TaskController {
    async create(req, res, next) {
        try {
            const task = await taskService_1.default.createTask(req.body);
            res.status(201).json({
                success: true,
                data: task,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const task = await taskService_1.default.getTaskById(req.params.id);
            res.status(200).json({
                success: true,
                data: task,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getByProject(req, res, next) {
        try {
            const tasks = await taskService_1.default.getProjectTasks(req.params.projectId);
            res.status(200).json({
                success: true,
                data: tasks,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const task = await taskService_1.default.updateTask(req.params.id, req.body);
            res.status(200).json({
                success: true,
                data: task,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await taskService_1.default.deleteTask(req.params.id);
            res.status(200).json({
                success: true,
                message: "Task deleted successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new TaskController();
