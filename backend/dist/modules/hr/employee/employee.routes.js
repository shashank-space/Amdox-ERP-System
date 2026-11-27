"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const employee_controller_1 = __importDefault(require("./employee.controller"));
const auth_middleware_1 = __importDefault(require("../../../middleware/auth.middleware"));
const role_middleware_1 = __importDefault(require("../../../middleware/role.middleware"));
const roles_1 = require("../../../shared/constants/roles");
const router = (0, express_1.Router)();
// Create Employee (Admin Only)
router.post("/", auth_middleware_1.default, (0, role_middleware_1.default)(roles_1.Roles.ADMIN), employee_controller_1.default.createEmployee);
// Get All Employees (Admin & Manager)
router.get("/", auth_middleware_1.default, (0, role_middleware_1.default)(roles_1.Roles.ADMIN, roles_1.Roles.MANAGER), employee_controller_1.default.getAllEmployees);
// Get Employee By ID (Admin & Manager)
router.get("/:id", auth_middleware_1.default, (0, role_middleware_1.default)(roles_1.Roles.ADMIN, roles_1.Roles.MANAGER), employee_controller_1.default.getEmployeeById);
// Update Employee (Admin Only)
router.put("/:id", auth_middleware_1.default, (0, role_middleware_1.default)(roles_1.Roles.ADMIN), employee_controller_1.default.updateEmployee);
// Delete Employee (Admin Only)
router.delete("/:id", auth_middleware_1.default, (0, role_middleware_1.default)(roles_1.Roles.ADMIN), employee_controller_1.default.deleteEmployee);
exports.default = router;
