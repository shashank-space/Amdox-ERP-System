import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

const PrivateRoute = () => {
  const location = useLocation();

  const { isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );

  // Check if JWT token exists
  const token = localStorage.getItem("token");

  if (isAuthenticated || token) {
    return <Outlet />;
  }

  return (
    <Navigate
      to="/login"
      replace
      state={{ from: location }}
    />
  );
};

export default PrivateRoute;