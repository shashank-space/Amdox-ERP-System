"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const register = async (req, res) => {
    res.status(201).json({
        success: true,
        message: "Register API"
    });
};
exports.register = register;
const login = async (req, res) => {
    res.status(200).json({
        success: true,
        message: "Login API"
    });
};
exports.login = login;
