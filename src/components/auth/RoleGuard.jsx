import { Navigate, useLocation } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { canAccessPath } from "../../utils/roles";

export default function RoleGuard({ allowedRoles, children }) {
  const { user } = useAuth();
  const location = useLocation();
  const allowed = allowedRoles ? allowedRoles.includes(user?.role) : canAccessPath(user?.role, location.pathname);
  return allowed ? children : <Navigate to="/unauthorized" replace state={{ attemptedPath: location.pathname }} />;
}
