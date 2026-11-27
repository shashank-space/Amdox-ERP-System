"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const resourceService_1 = __importDefault(require("../../services/project/resourceService"));
class ResourceController {
    async create(req, res, next) {
        try {
            const resource = await resourceService_1.default.assignResource(req.body);
            res.status(201).json({
                success: true,
                data: resource,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async getByProject(req, res, next) {
        try {
            const resources = await resourceService_1.default.getProjectResources(req.params.projectId);
            res.status(200).json({
                success: true,
                data: resources,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const resource = await resourceService_1.default.updateResource(req.params.id, req.body);
            res.status(200).json({
                success: true,
                data: resource,
            });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            await resourceService_1.default.deleteResource(req.params.id);
            res.status(200).json({
                success: true,
                message: "Resource removed successfully",
            });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new ResourceController();
