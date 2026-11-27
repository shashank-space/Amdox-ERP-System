import { Routes, Route } from "react-router-dom";

import Layout from "../components/common/Layout";
import PrivateRoute from "../components/auth/PrivateRoute";

import Login from "../pages/login";
import RegisterForm from "../components/auth/RegisterForm";
import Dashboard from "../pages/Dashboard";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterForm />} />

      <Route element={<PrivateRoute />}>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;