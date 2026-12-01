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
import paymentRunRoutes from "./finance/paymentRunRoutes";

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

import roleRoutes from "./rbac/roleRoutes";
import permissionRoutes from "./rbac/permissionRoutes";
import userRoleRoutes from "./rbac/userRoleRoutes";

const router = Router();

// Core
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/tenants", tenantRoutes);

// HR
router.use("/hr/employees", employeeRoutes);
router.use("/hr/leaves", leaveRoutes);
router.use("/hr/attendance", attendanceRoutes);
router.use("/hr/payroll", payrollRoutes);
router.use("/hr/organisation", organisationRoutes);

// Finance
router.use("/finance/ledger", ledgerRoutes);
router.use("/finance/ap", apRoutes);
router.use("/finance/accounts-payable", apRoutes);
router.use("/finance/ar", arRoutes);
router.use("/finance/accounts-receivable", arRoutes);
router.use("/finance/currency", currencyRoutes);
router.use("/finance/payment-runs", paymentRunRoutes);

// Supply Chain
router.use("/supply-chain/po", poRoutes);
router.use("/supply-chain/purchase-orders", poRoutes);
router.use("/supply-chain/inventory", inventoryRoutes);
router.use("/supply-chain/vendors", vendorRoutes);
router.use("/supply-chain/suppliers", vendorRoutes);
router.use("/supply-chain/forecasting", forecastingRoutes);

// Projects
router.use("/projects", projectRoutes);
router.use("/tasks", taskRoutes);
router.use("/resources", resourceRoutes);
router.use("/budgets", budgetRoutes);

// Dashboard
router.use("/dashboard", dashboardRoutes);
router.use("/widgets", widgetRoutes);
router.use("/reports", reportRoutes);

// Notifications
router.use("/notifications", notificationRoutes);
router.use("/events", eventRoutes);
router.use("/webhooks", webhookRoutes);

// RBAC
router.use("/roles", roleRoutes);
router.use("/permissions", permissionRoutes);
router.use("/user-roles", userRoleRoutes);

export default router;
