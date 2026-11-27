import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";

import PrivateRoute from "../components/auth/PrivateRoute";
import Layout from "../components/common/Layout";

const LoginForm = lazy(() => import("../components/auth/LoginForm"));
const RegisterForm = lazy(() => import("../components/auth/RegisterForm"));
const ForgotPassword = lazy(() => import("../components/auth/ForgotPassword"));
const NotFound = lazy(() => import("../pages/NotFound"));

const Dashboard = lazy(() => import("../pages/Dashboard"));
const Profile = lazy(() => import("../pages/Profile"));
const Notifications = lazy(() => import("../pages/Notifications"));

const Employees = lazy(() => import("../pages/hr/Employees"));
const Attendance = lazy(() => import("../pages/hr/Attendance"));
const Leave = lazy(() => import("../pages/hr/Leave"));
const Payroll = lazy(() => import("../pages/hr/Payroll"));

const Ledger = lazy(() => import("../pages/finance/Ledger"));
const Payables = lazy(() => import("../pages/finance/Payables"));
const Receivables = lazy(() => import("../pages/finance/Receivables"));
const FinanceReports = lazy(() => import("../pages/finance/Reports"));

const Inventory = lazy(() => import("../pages/supply-chain/Inventory"));
const PurchaseOrders = lazy(() => import("../pages/supply-chain/PurchaseOrders"));
const Vendors = lazy(() => import("../pages/supply-chain/Vendors"));
const Forecasting = lazy(() => import("../pages/supply-chain/Forecasting"));

const ProjectsList = lazy(() => import("../pages/project/ProjectsList"));
const ProjectDetail = lazy(() => import("../pages/project/ProjectDetail"));
const ResourcePlanning = lazy(() => import("../pages/project/ResourcePlanning"));

const AuditLog = lazy(() => import("../pages/reports/AuditLog"));
const ReportBuilder = lazy(() => import("../pages/reports/ReportBuilder"));
const ReportExport = lazy(() => import("../pages/reports/ReportExport"));
const ScheduledReports = lazy(() => import("../pages/reports/ScheduledReports"));

const General = lazy(() => import("../pages/settings/General"));
const Integrations = lazy(() => import("../pages/settings/Integrations"));
const Roles = lazy(() => import("../pages/settings/Roles"));
const Users = lazy(() => import("../pages/settings/Users"));

const PageLoader = () => (
  <Box
    sx={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "60vh",
    }}
  >
    <CircularProgress />
  </Box>
);

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ================= PUBLIC ================= */}
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* ================= PRIVATE ================= */}
        <Route element={<PrivateRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notifications" element={<Notifications />} />

            {/* HR */}
            <Route path="/hr/employees" element={<Employees />} />
            <Route path="/hr/attendance" element={<Attendance />} />
            <Route path="/hr/leave" element={<Leave />} />
            <Route path="/hr/payroll" element={<Payroll />} />

            {/* Finance */}
            <Route path="/finance/ledger" element={<Ledger />} />
            <Route path="/finance/payables" element={<Payables />} />
            <Route path="/finance/receivables" element={<Receivables />} />
            <Route path="/finance/reports" element={<FinanceReports />} />

            {/* Supply Chain */}
            <Route path="/supply-chain/inventory" element={<Inventory />} />
            <Route
              path="/supply-chain/purchase-orders"
              element={<PurchaseOrders />}
            />
            <Route path="/supply-chain/vendors" element={<Vendors />} />
            <Route path="/supply-chain/forecasting" element={<Forecasting />} />

            {/* Projects */}
            <Route path="/projects/list" element={<ProjectsList />} />
            <Route path="/projects/details/:id" element={<ProjectDetail />} />
            <Route path="/projects/resources" element={<ResourcePlanning />} />

            {/* Reports */}
            <Route path="/reports/builder" element={<ReportBuilder />} />
            <Route path="/reports/export" element={<ReportExport />} />
            <Route path="/reports/audit-log" element={<AuditLog />} />
            <Route path="/reports/scheduled" element={<ScheduledReports />} />

            {/* Settings */}
            <Route
              path="/settings"
              element={<Navigate to="/settings/general" replace />}
            />
            <Route path="/settings/general" element={<General />} />
            <Route path="/settings/integrations" element={<Integrations />} />
            <Route path="/settings/roles" element={<Roles />} />
            <Route path="/settings/users" element={<Users />} />
          </Route>
        </Route>

        {/* ================= REDIRECT / FALLBACK ================= */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
