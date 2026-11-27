"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const auth_model_1 = __importDefault(require("./auth.model"));
class AuthRepository {
    async findByEmail(email) {
        return auth_model_1.default.findOne({ email });
    }
    async findById(id) {
        return auth_model_1.default.findById(id).select("-password");
    }
    async createUser(userData) {
        return auth_model_1.default.create(userData);
    }
}
exports.default = new AuthRepository();
