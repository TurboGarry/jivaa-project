import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { roleLabels } from "../../utils/roles";

export default function DashboardShell({ eyebrow, title, description, children }) { const { user } = useAuth(); return <main className="container-jivaa section-jivaa min-h-[55vh]"><div className="flex flex-wrap items-start justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-widest text-teal">{eyebrow}</p><h1 className="mt-2 font-heading text-3xl font-bold md:text-4xl">{title}</h1><p className="mt-3 text-slate-600">{description}</p></div><div className="rounded-full bg-[#F0EAFB] px-4 py-2 text-sm font-semibold text-teal">{roleLabels[user.role]}</div></div><div className="mt-8">{children}</div></main>; }

export function DashboardTile({ label, value, tone = "lavender" }) { return <article className={`rounded-card p-5 ${tone === "mint" ? "bg-[#E4F4ED]" : "bg-[#F0EAFB]"}`}><p className="text-sm text-slate-600">{label}</p><p className="mt-2 font-heading text-2xl font-bold text-teal">{value}</p></article>; }

export function DashboardNotice({ children }) { return <div className="card-jivaa mt-6 p-6"><h2 className="font-heading text-xl font-semibold">Next steps</h2><p className="mt-2 text-slate-600">{children}</p><Link to="/profile" className="btn-outline mt-5">Manage profile</Link></div>; }
