import { useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { useCare } from "../../context/CareContext";
import StatusBadge from "../../components/care/StatusBadge";
import VerificationStatus from "../../components/care/VerificationStatus";

export default function CaregiverVerificationPage() {
  const { user, updateProfile } = useAuth();
  const { caregiverDocuments, submitCaregiverDocument, setCaregiverVerification } = useCare();
  const [fileName, setFileName] = useState("");
  const [message, setMessage] = useState("");
  const status = user.verificationStatus || "PENDING";
  const submit = () => {
    if (!fileName) return;
    submitCaregiverDocument({ caregiverId: user.id, fileName, documentType: "IDENTITY_PLACEHOLDER" });
    updateProfile({ verificationStatus: "UNDER_REVIEW" });
    setCaregiverVerification(user.id, "UNDER_REVIEW");
    setMessage("Mock document metadata received. A real secure upload is not connected.");
    setFileName("");
  };
  const completeReview = () => {
    updateProfile({ verificationStatus: "VERIFIED" });
    setCaregiverVerification(user.id, "VERIFIED");
    setMessage("Mock operations review marked this caregiver VERIFIED.");
  };
  return <main className="container-jivaa section-jivaa min-h-[55vh]"><Link to="/dashboard/caregiver" className="text-sm font-semibold text-teal underline">← Caregiver dashboard</Link><div className="mt-5 max-w-2xl"><p className="text-xs font-bold uppercase tracking-widest text-teal">Caregiver verification</p><h1 className="mt-2 font-heading text-3xl font-bold">Build trust before matching</h1><p className="mt-3 text-slate-600">Your account is separate from your verification status. Only verified caregivers can be proposed in the mock matching workflow.</p></div><div className="mt-8 grid max-w-4xl gap-6 md:grid-cols-2"><div className="card-jivaa p-6"><VerificationStatus status={status} label="Current caregiver status" /><div className="mt-6 space-y-3 text-sm text-slate-600"><p>1. Submit placeholder metadata</p><p>2. Operations reviews your application</p><p>3. Verified caregivers become matchable</p></div>{status === "UNDER_REVIEW" && <button className="btn-primary mt-6 w-full" onClick={completeReview}>Complete mock operations review</button>}{status === "REJECTED" && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">Previous mock submission needs resubmission.</p>}</div><div className="card-jivaa p-6"><h2 className="font-heading text-xl font-semibold">Submit verification metadata</h2><p className="mt-2 text-sm text-slate-600">This control simulates an upload result only. Do not use real identity documents in this frontend.</p><input type="file" onChange={(event) => setFileName(event.target.files?.[0]?.name || "")} className="mt-5 block w-full rounded-xl border border-dashed border-slate-300 p-3 text-sm" /><button className="btn-outline mt-5 w-full" disabled={!fileName} onClick={submit}>Submit for mock review</button>{message && <p role="status" className="mt-4 rounded-xl bg-[#E4F4ED] p-3 text-sm text-teal">{message}</p>}<p className="mt-4 text-xs text-slate-500">Mock submissions received: {caregiverDocuments.filter((doc) => doc.caregiverId === user.id).length}</p></div></div><div className="mt-6 max-w-4xl rounded-card bg-[#F0EAFB] p-5"><StatusBadge status={status} /><p className="mt-2 text-sm text-slate-700">A secure backend must own document storage, review decisions, and rejection reasons.</p></div></main>;
}
