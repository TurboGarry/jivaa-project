import { Link } from "react-router-dom";
export default function DashboardBreadcrumbs({ current }) { return <nav aria-label="Breadcrumb" className="mb-3 text-xs text-slate-500"><Link to="/" className="hover:text-teal">Home</Link><span className="mx-2">/</span><span className="font-semibold text-teal">{current}</span></nav>; }
