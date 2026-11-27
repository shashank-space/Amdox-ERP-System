"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_repository_1 = __importDefault(require("./auth.repository"));
class AuthService {
    async register(userData) {
        const existingUser = await auth_repository_1.default.findByEmail(userData.email);
        if (existingUser) {
            throw new Error("User already exists");
        }
        const hashedPassword = await bcryptjs_1.default.hash(userData.password, 10);
        const user = await auth_repository_1.default.createUser({
            ...userData,
            password: hashedPassword,
            role: "employee",
        });
        const token = jsonwebtoken_1.default.sign({
            id: user._id,
            email: user.email,
            role: user.role,
        }, process.env.JWT_SECRET, {
            expiresIn: (process.env.JWT_EXPIRES_IN || "7d"),
        });
        return { user, token };
    }
    async login(email, password) {
        const user = await auth_repository_1.default.findByEmail(email);
        if (!user) {
            throw new Error("Invalid email or password");
        }
        const isPasswordValid = await bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid email or password");
        }
        const token = jsonwebtoken_1.default.sign({
            id: user._id,
            email: user.email,
            role: user.role,
        }, process.env.JWT_SECRET, {
            expiresIn: (process.env.JWT_EXPIRES_IN || "7d"),
        });
        const safeUser = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        };
        return {
            user: safeUser,
            token,
        };
    }
    async getCurrentUser(id) {
        const user = await auth_repository_1.default.findById(id);
        if (!user) {
            throw new Error("User not found");
        }
        return user;
    }
}
exports.default = new AuthService();
