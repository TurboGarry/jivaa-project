import { Link } from "react-router-dom";
import AuthShell from "../../components/auth/AuthShell";

export default function RegisterPage() {
  return <AuthShell title="Create your Jivaa account" description="Choose the account type that matches how you’ll use Jivaa."><div className="grid gap-4 md:grid-cols-2"><Link to="/register/client" className="card-jivaa bg-[#F0EAFB] p-6 hover:-translate-y-1"><div className="text-4xl" aria-hidden="true">🏡</div><h2 className="mt-5 font-heading text-xl font-bold">Register as a Client</h2><p className="mt-2 text-sm text-slate-700">For families purchasing products or hiring caregivers.</p><span className="btn-primary mt-6">Continue as client</span></Link><Link to="/register/caregiver" className="card-jivaa bg-[#E4F4ED] p-6 hover:-translate-y-1"><div className="text-4xl" aria-hidden="true">🤝</div><h2 className="mt-5 font-heading text-xl font-bold">Register as a Caregiver</h2><p className="mt-2 text-sm text-slate-700">For people applying to provide nanny or elderly care services.</p><span className="btn-primary mt-6">Continue as caregiver</span></Link></div></AuthShell>;
}
