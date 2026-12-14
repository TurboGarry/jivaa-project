import { Link } from "react-router-dom";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import { demoCredentials } from "../../services/authService";
import PasswordInput from "./PasswordInput";

export default function LoginForm({ onSuccess }) {
  const { login, error, isMockAuth } = useAuth();
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [validation, setValidation] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.password) next.password = "Enter your password.";
    setValidation(next); setMessage("");
    if (Object.keys(next).length) return;
    setLoading(true);
    try { const user = await login(form); setMessage("Signed in successfully."); onSuccess(user); }
    catch { /* AuthContext exposes a safe error message. */ }
    finally { setLoading(false); }
  };
  return <form onSubmit={submit} className="card-jivaa space-y-5 p-6 md:p-8" noValidate>
    {(error || message) && <p role="alert" className={`rounded-xl px-4 py-3 text-sm ${error ? "bg-red-50 text-red-800" : "bg-[#E4F4ED] text-teal"}`}>{error || message}</p>}
    <label className="block text-sm font-semibold text-teal">Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" aria-invalid={Boolean(validation.email)} required />{validation.email && <span className="mt-1 block text-xs font-normal text-red-700">{validation.email}</span>}</label>
    <PasswordInput id="password" label="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="current-password" error={validation.password} />
    <div className="flex items-center justify-between gap-3 text-sm"><label className="flex items-center gap-2 text-slate-600"><input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} className="accent-teal" /> Keep me signed in</label><Link to="/forgot-password" className="font-semibold text-teal underline">Forgot password?</Link></div>
    <button className="btn-primary w-full disabled:cursor-wait disabled:opacity-60" disabled={loading}>{loading ? "Signing in…" : "Log in"}</button>
    <p className="text-center text-sm text-slate-600">New to Jivaa? <Link to="/register" className="font-semibold text-teal underline">Create an account</Link></p>
    {/* {isMockAuth && demoCredentials && <p className="rounded-xl bg-[#F0EAFB] p-3 text-xs text-slate-600"><strong>Development demo:</strong> {demoCredentials.email} / {demoCredentials.password}</p>} */}
  </form>;
}
