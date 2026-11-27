"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResourceRepository = void 0;
const Resource_1 = __importDefault(require("../../models/project/Resource"));
class ResourceRepository {
    async create(data) {
        return await Resource_1.default.create(data);
    }
    async findById(id) {
        return await Resource_1.default.findById(id);
    }
    async findByProject(projectId) {
        return await Resource_1.default.find({ projectId })
            .populate("employeeId");
    }
    async update(id, data) {
        return await Resource_1.default.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        });
    }
    async delete(id) {
        return await Resource_1.default.findByIdAndDelete(id);
    }
}
exports.ResourceRepository = ResourceRepository;
exports.default = new ResourceRepository();
