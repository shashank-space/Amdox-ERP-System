"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUser = exports.getUsers = void 0;
const userService_1 = __importDefault(require("../services/userService"));
const getUsers = async (req, res) => {
    const users = await userService_1.default.getAllUsers();
    return res.status(200).json({
        success: true,
        data: users,
    });
};
exports.getUsers = getUsers;
const getUser = async (req, res) => {
    const user = await userService_1.default.getUserById(req.params.id);
    return res.status(200).json({
        success: true,
        data: user,
    });
};
exports.getUser = getUser;
