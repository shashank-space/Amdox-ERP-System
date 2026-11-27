"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEmployeeSchema = void 0;
const zod_1 = require("zod");
exports.createEmployeeSchema = zod_1.z.object({
    employeeId: zod_1.z.string().min(1, "Employee ID is required"),
    firstName: zod_1.z.string().min(2, "First name must be at least 2 characters"),
    lastName: zod_1.z.string().min(2, "Last name must be at least 2 characters"),
    email: zod_1.z.string().email("Invalid email address"),
    phone: zod_1.z
        .string()
        .min(10, "Phone number must be at least 10 digits")
        .max(15, "Phone number is too long"),
    department: zod_1.z.string().min(2, "Department is required"),
    designation: zod_1.z.string().min(2, "Designation is required"),
    salary: zod_1.z.number().positive("Salary must be greater than 0"),
    joiningDate: zod_1.z.coerce.date(),
    status: zod_1.z.enum(["active", "inactive"]).optional(),
});
