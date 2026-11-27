"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const projectService_1 = __importDefault(require("../../services/project/projectService"));
class ProjectController {
    async create(req, res, next) {
        try {
            const project = await projectService_1.default.createProject({
                ...req.body,
                tenantId: req.user?.tenantId,
            });
            res.status(201).json({
                success: true,
                data: project,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const project = await projectService_1.default.getProjectById(req.params.id);
            res.status(200).json({
                success: true,
                data: project,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            if (!req.user) {
                res.status(401).json({
                    success: false,
                    message: "Unauthorized",
                });
                return;
            }
            const projects = await projectService_1.default.getProjectsByTenant(req.user.tenantId);
            res.status(200).json({
                success: true,
                data: projects,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const project = await projectService_1.default.updateProject(req.params.id, req.body);
            res.status(200).json({
                success: true,
                data: project,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await projectService_1.default.deleteProject(req.params.id);
            res.status(200).json({
                success: true,
                message: "Project deleted successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new ProjectController();
