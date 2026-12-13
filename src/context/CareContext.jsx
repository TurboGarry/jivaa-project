import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { caregiverProfiles, demoCareRequests } from "../data/careData";
import { createCareRequest, decideCaregiver, decideClient, proposeCaregiver, recordMockAttendance, transitionRequest } from "../utils/careWorkflow";

const CareContext = createContext(null);

export function CareProvider({ children }) {
  const [requests, setRequests] = useState(demoCareRequests);
  const [profiles, setProfiles] = useState(caregiverProfiles);
  const [householdDocuments, setHouseholdDocuments] = useState([]);
  const [caregiverDocuments, setCaregiverDocuments] = useState([]);

  const createRequest = useCallback((payload) => {
    const request = createCareRequest(payload);
    setRequests((current) => [request, ...current]);
    return request;
  }, []);

  const getRequest = useCallback((id) => requests.find((request) => request.id === id), [requests]);
  const updateRequest = useCallback((id, updater) => setRequests((current) => current.map((request) => request.id === id ? updater(request) : request)), []);
  const advanceRequest = useCallback((id, status, detail) => updateRequest(id, (request) => transitionRequest(request, status, detail)), [updateRequest]);
  const submitHouseholdDocument = useCallback((metadata) => setHouseholdDocuments((current) => [...current, { ...metadata, id: `household-doc-${Date.now()}`, status: "RECEIVED", submittedAt: new Date().toISOString() }]), []);
  const submitCaregiverDocument = useCallback((metadata) => setCaregiverDocuments((current) => [...current, { ...metadata, id: `caregiver-doc-${Date.now()}`, status: "RECEIVED", submittedAt: new Date().toISOString() }]), []);
  const setCaregiverVerification = useCallback((caregiverId, verificationStatus) => setProfiles((current) => current.map((profile) => profile.id === caregiverId ? { ...profile, verificationStatus } : profile)), []);
  const updateCaregiverAvailability = useCallback((caregiverId, availability) => setProfiles((current) => current.map((profile) => profile.id === caregiverId ? { ...profile, availabilitySettings: availability, availability: availability.available ? `${availability.workdays} · ${availability.shift}` : "Unavailable" } : profile)), []);
  const markHouseholdVerified = useCallback((clientId) => setRequests((current) => current.map((request) => request.clientId === clientId && request.status === "VERIFICATION_PENDING" ? transitionRequest({ ...request, householdVerified: true }, "MATCHING", "Household mock verification completed.") : request)), []);
  const proposeMatch = useCallback((id, caregiverId) => updateRequest(id, (request) => proposeCaregiver(request, caregiverId)), [updateRequest]);
  const clientDecision = useCallback((id, accepted) => updateRequest(id, (request) => decideClient(request, accepted)), [updateRequest]);
  const caregiverDecision = useCallback((id, accepted) => updateRequest(id, (request) => decideCaregiver(request, accepted)), [updateRequest]);
  const cancelRequest = useCallback((id) => advanceRequest(id, "CANCELLED", "Request cancelled by the client."), [advanceRequest]);
  const recordAttendance = useCallback((id, entry) => updateRequest(id, (request) => recordMockAttendance(request, entry)), [updateRequest]);
  const addFeedback = useCallback((id, feedback) => updateRequest(id, (request) => ({ ...request, feedback: [...(request.feedback || []), { ...feedback, submittedAt: new Date().toISOString() }] })), [updateRequest]);
  const addComplaint = useCallback((id, complaint) => updateRequest(id, (request) => ({ ...request, complaints: [...(request.complaints || []), { ...complaint, submittedAt: new Date().toISOString(), status: "RECEIVED" }] })), [updateRequest]);
  const requestReplacement = useCallback((id, reason) => updateRequest(id, (request) => transitionRequest({ ...request, replacementRequested: true }, "MATCHING", `Replacement requested: ${reason}`)), [updateRequest]);

  const value = useMemo(() => ({ requests, caregiverProfiles: profiles, householdDocuments, caregiverDocuments, createRequest, getRequest, advanceRequest, submitHouseholdDocument, submitCaregiverDocument, setCaregiverVerification, updateCaregiverAvailability, markHouseholdVerified, proposeMatch, clientDecision, caregiverDecision, cancelRequest, recordAttendance, addFeedback, addComplaint, requestReplacement }), [requests, profiles, householdDocuments, caregiverDocuments, createRequest, getRequest, advanceRequest, submitHouseholdDocument, submitCaregiverDocument, setCaregiverVerification, updateCaregiverAvailability, markHouseholdVerified, proposeMatch, clientDecision, caregiverDecision, cancelRequest, recordAttendance, addFeedback, addComplaint, requestReplacement]);
  return <CareContext.Provider value={value}>{children}</CareContext.Provider>;
}

export function useCare() { const context = useContext(CareContext); if (!context) throw new Error("useCare must be used inside CareProvider"); return context; }
