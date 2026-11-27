import { Router } from "express";

import authRoutes from "./authRoutes";
import userRoutes from "./userRoutes";
import tenantRoutes from "./tenantRoutes";

import employeeRoutes from "./hr/employeeRoutes";
import leaveRoutes from "./hr/leaveRoutes";
import attendanceRoutes from "./hr/attendanceRoutes";
import payrollRoutes from "./hr/payrollRoutes";
import organisationRoutes from "./hr/organisationRoutes";
import ledgerRoutes from "./finance/ledgerRoutes";
import apRoutes from "./finance/apRoutes";
import arRoutes from "./finance/arRoutes";
import currencyRoutes from "./finance/currencyRoutes";

import poRoutes from "./supplyChain/poRoutes";
import inventoryRoutes from "./supplyChain/inventoryRoutes";
import vendorRoutes from "./supplyChain/vendorRoutes";
import forecastingRoutes from "./supplyChain/forecastingRoutes";

import projectRoutes from "./project/projectRoutes";
import taskRoutes from "./project/taskRoutes";
import resourceRoutes from "./project/resourceRoutes";
import budgetRoutes from "./project/budgetRoutes";

import dashboardRoutes from "./dashboard/dashboardRoutes";
import widgetRoutes from "./dashboard/widgetRoutes";
import reportRoutes from "./dashboard/reportRoutes";

import notificationRoutes from "./notification/notificationRoutes";
import eventRoutes from "./notification/eventRoutes";
import webhookRoutes from "./notification/webhookRoutes";

const router = Router();

// Core Routes
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/tenants", tenantRoutes);

// HR Routes
router.use("/hr/employees", employeeRoutes);
router.use("/hr/leaves", leaveRoutes);
router.use("/hr/attendance", attendanceRoutes);
router.use("/hr/payroll", payrollRoutes);
router.use("/hr/organisation", organisationRoutes);

// Finance Routes
router.use("/finance/ledger", ledgerRoutes);
router.use("/finance/ap", apRoutes);
router.use("/finance/ar", arRoutes);
router.use("/finance/currency", currencyRoutes);

// Supply Chain Routes
router.use("/supply-chain/po", poRoutes);
router.use("/supply-chain/inventory", inventoryRoutes);
router.use("/supply-chain/vendors", vendorRoutes);
router.use("/supply-chain/forecasting", forecastingRoutes);

// Project Routes
// Project Module
router.use("/projects", projectRoutes);
router.use("/tasks", taskRoutes);
router.use("/resources", resourceRoutes);
router.use("/budgets", budgetRoutes);

// Dashboard Routes
router.use("/dashboards", dashboardRoutes);
router.use("/widgets", widgetRoutes);
router.use("/reports", reportRoutes);

// Notification Routes
router.use("/notifications", notificationRoutes);
router.use("/events", eventRoutes);
router.use("/webhooks", webhookRoutes);

export default router;