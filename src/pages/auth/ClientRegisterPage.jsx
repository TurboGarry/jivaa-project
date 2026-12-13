import { useNavigate } from "react-router-dom";
import AuthShell from "../../components/auth/AuthShell";
import ClientRegisterForm from "../../components/auth/ClientRegisterForm";
import { getDashboardPath } from "../../utils/roles";

export default function ClientRegisterPage() { const navigate = useNavigate(); return <AuthShell eyebrow="Client registration" title="Create a client account" description="Shop essentials and keep your household care details together."><ClientRegisterForm onSuccess={(user) => navigate(getDashboardPath(user.role), { replace: true })} /></AuthShell>; }
