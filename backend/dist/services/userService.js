"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const userRepository_1 = __importDefault(require("../repositories/userRepository"));
class UserService {
    async getAllUsers() {
        return userRepository_1.default.findAll();
    }
    async getUserById(id) {
        return userRepository_1.default.findById(id);
    }
    async createUser(data) {
        return userRepository_1.default.create(data);
    }
    async updateUser(id, data) {
        return userRepository_1.default.update(id, data);
    }
    async deleteUser(id) {
        return userRepository_1.default.delete(id);
    }
}
exports.default = new UserService();
