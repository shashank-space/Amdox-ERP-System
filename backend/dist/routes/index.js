"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authRoutes_1 = __importDefault(require("./authRoutes"));
const userRoutes_1 = __importDefault(require("./userRoutes"));
const tenantRoutes_1 = __importDefault(require("./tenantRoutes"));
const employeeRoutes_1 = __importDefault(require("./hr/employeeRoutes"));
const leaveRoutes_1 = __importDefault(require("./hr/leaveRoutes"));
const attendanceRoutes_1 = __importDefault(require("./hr/attendanceRoutes"));
const payrollRoutes_1 = __importDefault(require("./hr/payrollRoutes"));
const organisationRoutes_1 = __importDefault(require("./hr/organisationRoutes"));
const ledgerRoutes_1 = __importDefault(require("./finance/ledgerRoutes"));
const apRoutes_1 = __importDefault(require("./finance/apRoutes"));
const arRoutes_1 = __importDefault(require("./finance/arRoutes"));
const currencyRoutes_1 = __importDefault(require("./finance/currencyRoutes"));
const poRoutes_1 = __importDefault(require("./supplyChain/poRoutes"));
const inventoryRoutes_1 = __importDefault(require("./supplyChain/inventoryRoutes"));
const vendorRoutes_1 = __importDefault(require("./supplyChain/vendorRoutes"));
const forecastingRoutes_1 = __importDefault(require("./supplyChain/forecastingRoutes"));
const projectRoutes_1 = __importDefault(require("./project/projectRoutes"));
const taskRoutes_1 = __importDefault(require("./project/taskRoutes"));
const resourceRoutes_1 = __importDefault(require("./project/resourceRoutes"));
const budgetRoutes_1 = __importDefault(require("./project/budgetRoutes"));
const dashboardRoutes_1 = __importDefault(require("./dashboard/dashboardRoutes"));
const widgetRoutes_1 = __importDefault(require("./dashboard/widgetRoutes"));
const reportRoutes_1 = __importDefault(require("./dashboard/reportRoutes"));
const notificationRoutes_1 = __importDefault(require("./notification/notificationRoutes"));
const eventRoutes_1 = __importDefault(require("./notification/eventRoutes"));
const webhookRoutes_1 = __importDefault(require("./notification/webhookRoutes"));
const router = (0, express_1.Router)();
// Core Routes
router.use("/auth", authRoutes_1.default);
router.use("/users", userRoutes_1.default);
router.use("/tenants", tenantRoutes_1.default);
// HR Routes
router.use("/hr/employees", employeeRoutes_1.default);
router.use("/hr/leaves", leaveRoutes_1.default);
router.use("/hr/attendance", attendanceRoutes_1.default);
router.use("/hr/payroll", payrollRoutes_1.default);
router.use("/hr/organisation", organisationRoutes_1.default);
// Finance Routes
router.use("/finance/ledger", ledgerRoutes_1.default);
router.use("/finance/ap", apRoutes_1.default);
router.use("/finance/ar", arRoutes_1.default);
router.use("/finance/currency", currencyRoutes_1.default);
// Supply Chain Routes
router.use("/supply-chain/po", poRoutes_1.default);
router.use("/supply-chain/inventory", inventoryRoutes_1.default);
router.use("/supply-chain/vendors", vendorRoutes_1.default);
router.use("/supply-chain/forecasting", forecastingRoutes_1.default);
// Project Routes
// Project Module
router.use("/projects", projectRoutes_1.default);
router.use("/tasks", taskRoutes_1.default);
router.use("/resources", resourceRoutes_1.default);
router.use("/budgets", budgetRoutes_1.default);
// Dashboard Routes
router.use("/dashboards", dashboardRoutes_1.default);
router.use("/widgets", widgetRoutes_1.default);
router.use("/reports", reportRoutes_1.default);
// Notification Routes
router.use("/notifications", notificationRoutes_1.default);
router.use("/events", eventRoutes_1.default);
router.use("/webhooks", webhookRoutes_1.default);
exports.default = router;
