"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const projectRepository_1 = __importDefault(require("../../repositories/project/projectRepository"));
class ProjectService {
    async createProject(data) {
        const existingProjects = await projectRepository_1.default.findByTenant(data.tenantId.toString());
        const duplicate = existingProjects.find((project) => project.code === data.code);
        if (duplicate) {
            throw new Error("Project code already exists");
        }
        return await projectRepository_1.default.create(data);
    }
    async getProjectById(projectId) {
        const project = await projectRepository_1.default.findById(projectId);
        if (!project) {
            throw new Error("Project not found");
        }
        return project;
    }
    async getProjectsByTenant(tenantId) {
        return await projectRepository_1.default.findByTenant(tenantId);
    }
    async updateProject(projectId, data) {
        const project = await projectRepository_1.default.update(projectId, data);
        if (!project) {
            throw new Error("Project not found");
        }
        return project;
    }
    async deleteProject(projectId) {
        const project = await projectRepository_1.default.delete(projectId);
        if (!project) {
            throw new Error("Project not found");
        }
        return project;
    }
}
exports.default = new ProjectService();
