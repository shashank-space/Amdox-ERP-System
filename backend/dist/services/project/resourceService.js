"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const resourceRepository_1 = __importDefault(require("../../repositories/project/resourceRepository"));
const projectRepository_1 = __importDefault(require("../../repositories/project/projectRepository"));
class ResourceService {
    async assignResource(data) {
        const project = await projectRepository_1.default.findById(data.projectId.toString());
        if (!project) {
            throw new Error("Project not found");
        }
        if (!data.allocationPercentage ||
            data.allocationPercentage > 100) {
            throw new Error("Allocation percentage cannot exceed 100%");
        }
        return await resourceRepository_1.default.create(data);
    }
    async getProjectResources(projectId) {
        return await resourceRepository_1.default.findByProject(projectId);
    }
    async updateResource(resourceId, data) {
        const resource = await resourceRepository_1.default.update(resourceId, data);
        if (!resource) {
            throw new Error("Resource not found");
        }
        return resource;
    }
    async deleteResource(resourceId) {
        const resource = await resourceRepository_1.default.delete(resourceId);
        if (!resource) {
            throw new Error("Resource not found");
        }
        return resource;
    }
}
exports.default = new ResourceService();
