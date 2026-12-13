import { useNavigate } from "react-router-dom";
import AuthShell from "../../components/auth/AuthShell";
import CaregiverRegisterForm from "../../components/auth/CaregiverRegisterForm";
import { getDashboardPath } from "../../utils/roles";

export default function CaregiverRegisterPage() { const navigate = useNavigate(); return <AuthShell eyebrow="Caregiver registration" title="Join the Jivaa care network" description="Tell us how you’d like to support families. Verification comes next."><CaregiverRegisterForm onSuccess={(user) => navigate(getDashboardPath(user.role), { replace: true })} /></AuthShell>; }
