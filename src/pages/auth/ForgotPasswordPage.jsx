import { useState } from "react";
import { Link } from "react-router-dom";
import AuthShell from "../../components/auth/AuthShell";
import useAuth from "../../hooks/useAuth";
import { requestPasswordReset } from "../../services/authService";

export default function ForgotPasswordPage() {
  const { isMockAuth } = useAuth(); const [email, setEmail] = useState(""); const [state, setState] = useState({ loading: false, error: "", success: "" });
  const submit = async (event) => { event.preventDefault(); setState({ loading: true, error: "", success: "" }); try { await requestPasswordReset(email); setState({ loading: false, error: "", success: "If that account exists, password reset instructions will be sent." }); } catch (error) { setState({ loading: false, error: error.message, success: "" }); } };
  return <AuthShell title="Reset your password" description="We’ll only send instructions when a secure auth backend is connected."><form onSubmit={submit} className="card-jivaa space-y-5 p-6 md:p-8">{(state.error || state.success) && <p role="alert" className={`rounded-xl px-4 py-3 text-sm ${state.error ? "bg-red-50 text-red-800" : "bg-[#E4F4ED] text-teal"}`}>{state.error || state.success}</p>}<label className="block text-sm font-semibold text-teal">Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" required /></label><button className="btn-primary w-full disabled:opacity-60" disabled={state.loading || isMockAuth}>{isMockAuth ? "Backend required" : state.loading ? "Sending…" : "Send reset instructions"}</button><Link to="/login" className="block text-center text-sm font-semibold text-teal underline">Back to log in</Link></form></AuthShell>;
}
