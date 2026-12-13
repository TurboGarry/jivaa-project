import { useLocation, useNavigate } from "react-router-dom";
import AuthShell from "../../components/auth/AuthShell";
import LoginForm from "../../components/auth/LoginForm";
import { getDashboardPath, canAccessPath } from "../../utils/roles";

export default function LoginPage() {
  const navigate = useNavigate(); const location = useLocation();
  const onSuccess = (user) => { const from = location.state?.from?.pathname; navigate(from && canAccessPath(user.role, from) ? from : getDashboardPath(user.role), { replace: true }); };
  return <AuthShell title="Log in to Jivaa" description="Access your account, cart, and care journey."><LoginForm onSuccess={onSuccess} /></AuthShell>;
}
