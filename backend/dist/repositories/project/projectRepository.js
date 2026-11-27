"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectRepository = void 0;
const Project_1 = __importDefault(require("../../models/project/Project"));
class ProjectRepository {
    async create(data) {
        return await Project_1.default.create(data);
    }
    async findById(id) {
        return await Project_1.default.findById(id);
    }
    async findByTenant(tenantId) {
        return await Project_1.default.find({ tenantId })
            .populate("managerId")
            .sort({ createdAt: -1 });
    }
    async update(id, data) {
        return await Project_1.default.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        });
    }
    async delete(id) {
        return await Project_1.default.findByIdAndDelete(id);
    }
}
exports.ProjectRepository = ProjectRepository;
exports.default = new ProjectRepository();
