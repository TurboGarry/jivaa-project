import { Link } from "react-router-dom";
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import { validateRegistration } from "../../utils/authValidation";
import PasswordInput from "./PasswordInput";

export default function CaregiverRegisterForm({ onSuccess }) {
  const { register, error } = useAuth();
  const [form, setForm] = useState({ fullName: "", email: "", mobile: "", caregiverCategory: "NANNY", password: "", confirmPassword: "", terms: false });
  const [errors, setErrors] = useState({}); const [loading, setLoading] = useState(false);
  const update = (key, value) => setForm({ ...form, [key]: value });
  const submit = async (event) => { event.preventDefault(); const next = validateRegistration(form); setErrors(next); if (Object.keys(next).length) return; setLoading(true); try { const user = await register({ role: "CAREGIVER", fullName: form.fullName, email: form.email, mobile: form.mobile, caregiverCategory: form.caregiverCategory, password: form.password }); onSuccess(user); } catch {} finally { setLoading(false); } };
  return <form onSubmit={submit} className="card-jivaa space-y-4 p-6 md:p-8" noValidate>{error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
    <label className="block text-sm font-semibold text-teal">Full name<input value={form.fullName} onChange={(e) => update("fullName", e.target.value)} autoComplete="name" className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" required />{errors.fullName && <span className="text-xs font-normal text-red-700">{errors.fullName}</span>}</label>
    <label className="block text-sm font-semibold text-teal">Email address<input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" required />{errors.email && <span className="text-xs font-normal text-red-700">{errors.email}</span>}</label>
    <label className="block text-sm font-semibold text-teal">Mobile number<input type="tel" value={form.mobile} onChange={(e) => update("mobile", e.target.value)} autoComplete="tel" className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal" required />{errors.mobile && <span className="text-xs font-normal text-red-700">{errors.mobile}</span>}</label>
    <label className="block text-sm font-semibold text-teal">Caregiver category<select value={form.caregiverCategory} onChange={(e) => update("caregiverCategory", e.target.value)} className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal"><option value="NANNY">Nanny</option><option value="ELDERLY_ATTENDANT">Elderly Attendant</option></select></label>
    <PasswordInput id="password" label="Password" value={form.password} onChange={(e) => update("password", e.target.value)} autoComplete="new-password" error={errors.password} />
    <PasswordInput id="confirmPassword" label="Confirm password" value={form.confirmPassword} onChange={(e) => update("confirmPassword", e.target.value)} autoComplete="new-password" error={errors.confirmPassword} />
    <label className="flex items-start gap-2 text-sm text-slate-600"><input type="checkbox" checked={form.terms} onChange={(e) => update("terms", e.target.checked)} className="mt-1 accent-teal" required /><span>I agree to the <Link to="/terms" className="font-semibold text-teal underline">Terms</Link> and <Link to="/privacy" className="font-semibold text-teal underline">Privacy Policy</Link>.</span></label>{errors.terms && <p className="text-xs text-red-700">{errors.terms}</p>}
    <p className="rounded-xl bg-[#F0EAFB] p-3 text-xs text-slate-600">Your verification starts as <strong>PENDING</strong>. Registration does not verify your identity.</p><button className="btn-primary w-full disabled:opacity-60" disabled={loading}>{loading ? "Creating account…" : "Create caregiver account"}</button><p className="text-center text-sm text-slate-600">Already registered? <Link to="/login" className="font-semibold text-teal underline">Log in</Link></p>
  </form>;
}
