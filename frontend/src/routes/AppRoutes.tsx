import { Routes, Route, Navigate } from "react-router-dom";

import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";
import PrivateRoute from "../components/auth/PrivateRoute";
import Layout from "../components/common/Layout";


// Dashboard
import Dashboard from "../pages/Dashboard";


// Profile
import Profile from "../pages/Profile";


// Notifications
import Notifications from "../pages/Notifications";


// HR
import Employees from "../pages/hr/Employees";
import Attendance from "../pages/hr/Attendance";
import Leave from "../pages/hr/Leave";
import Payroll from "../pages/hr/Payroll";


// Finance
import Ledger from "../pages/finance/Ledger";
import Payables from "../pages/finance/Payables";
import Receivables from "../pages/finance/Receivables";
import FinanceReports from "../pages/finance/Reports";


// Supply Chain
import Inventory from "../pages/supply-chain/Inventory";
import PurchaseOrders from "../pages/supply-chain/PurchaseOrders";
import Vendors from "../pages/supply-chain/Vendors";
import Forecasting from "../pages/supply-chain/Forecasting";


// Projects
import ProjectsList from "../pages/project/ProjectsList";
import ProjectDetail from "../pages/project/ProjectDetail";
import ResourcePlanning from "../pages/project/ResourcePlanning";


// Reports
import AuditLog from "../pages/reports/AuditLog";
import ReportBuilder from "../pages/reports/ReportBuilder";
import ReportExport from "../pages/reports/ReportExport";
import ScheduledReports from "../pages/reports/ScheduledReports";


// Settings
import General from "../pages/settings/General";
import Integrations from "../pages/settings/Integrations";
import Roles from "../pages/settings/Roles";
import Users from "../pages/settings/Users";



export default function AppRoutes() {

return (

<Routes>


{/* ================= PUBLIC ================= */}

<Route
 path="/login"
 element={<LoginForm />}
/>


<Route
 path="/register"
 element={<RegisterForm />}
/>



{/* ================= PRIVATE ================= */}

<Route element={<PrivateRoute />}>

<Route element={<Layout />}>



{/* Dashboard */}

<Route
 path="/dashboard"
 element={<Dashboard />}
/>



{/* Profile */}

<Route
 path="/profile"
 element={<Profile />}
/>



{/* Notifications */}

<Route
 path="/notifications"
 element={<Notifications />}
/>





{/* ================= HR ================= */}


<Route
 path="/hr/employees"
 element={<Employees />}
/>


<Route
 path="/hr/attendance"
 element={<Attendance />}
/>


<Route
 path="/hr/leave"
 element={<Leave />}
/>


<Route
 path="/hr/payroll"
 element={<Payroll />}
/>





{/* ================= FINANCE ================= */}


<Route
 path="/finance/ledger"
 element={<Ledger />}
/>


<Route
 path="/finance/payables"
 element={<Payables />}
/>


<Route
 path="/finance/receivables"
 element={<Receivables />}
/>


<Route
 path="/finance/reports"
 element={<FinanceReports />}
/>





{/* ================= SUPPLY CHAIN ================= */}


<Route
 path="/supply-chain/inventory"
 element={<Inventory />}
/>


<Route
 path="/supply-chain/purchase-orders"
 element={<PurchaseOrders />}
/>


<Route
 path="/supply-chain/vendors"
 element={<Vendors />}
/>


<Route
 path="/supply-chain/forecasting"
 element={<Forecasting />}
/>





{/* ================= PROJECT ================= */}


<Route
 path="/projects/list"
 element={<ProjectsList />}
/>


<Route
 path="/projects/details/:id"
 element={<ProjectDetail />}
/>


<Route
 path="/projects/resources"
 element={<ResourcePlanning />}
/>





{/* ================= REPORTS ================= */}


<Route
 path="/reports/builder"
 element={<ReportBuilder />}
/>


<Route
 path="/reports/export"
 element={<ReportExport />}
/>


<Route
 path="/reports/audit-log"
 element={<AuditLog />}
/>


<Route
 path="/reports/scheduled"
 element={<ScheduledReports />}
/>





{/* ================= SETTINGS ================= */}


<Route
 path="/settings"
 element={
 <Navigate 
 to="/settings/general"
 replace
 />
 }
/>


<Route
 path="/settings/general"
 element={<General />}
/>


<Route
 path="/settings/integrations"
 element={<Integrations />}
/>


<Route
 path="/settings/roles"
 element={<Roles />}
/>


<Route
 path="/settings/users"
 element={<Users />}
/>



</Route>

</Route>





{/* ================= REDIRECT ================= */}


<Route
 path="/"
 element={
 <Navigate 
 to="/dashboard"
 replace
 />
 }
/>


<Route
 path="*"
 element={
 <Navigate 
 to="/dashboard"
 replace
 />
 }
/>


</Routes>

);

}