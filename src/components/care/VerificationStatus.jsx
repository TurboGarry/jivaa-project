import StatusBadge from "./StatusBadge";
export default function VerificationStatus({ status, label = "Verification status" }) { return <div className="flex items-center justify-between gap-3"><span className="text-sm text-slate-600">{label}</span><StatusBadge status={status} /></div>; }
