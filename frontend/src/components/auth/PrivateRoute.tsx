import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { useSelector } from "react-redux";

import type { RootState } from "../../store/store";

interface PrivateRouteProps {
  children?: React.ReactNode;
}

const PrivateRoute = ({
  children,
}: PrivateRouteProps) => {
  const location = useLocation();

  const {
    isAuthenticated,
    token,
  } = useSelector(
    (state: RootState) =>
      state.auth
  );

  if (
    !isAuthenticated ||
    !token
  ) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
        }}
      />
    );
  }

  if (children) {
    return <>{children}</>;
  }

  return <Outlet />;
};

export default PrivateRoute;