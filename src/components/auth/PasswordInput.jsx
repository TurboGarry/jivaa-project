import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function PasswordInput({ id, label, value, onChange, autoComplete, error }) {
  const [visible, setVisible] = useState(false);
  return <label htmlFor={id} className="block text-sm font-semibold text-teal">{label}<div className="relative mt-1"><input id={id} name={id} type={visible ? "text" : "password"} value={value} onChange={onChange} autoComplete={autoComplete} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 font-normal" aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} required /><button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-teal" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{error && <span id={`${id}-error`} className="mt-1 block text-xs font-normal text-red-700">{error}</span>}</label>;
}
