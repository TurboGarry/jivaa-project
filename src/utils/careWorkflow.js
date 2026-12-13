function timestamp() { return new Date().toISOString(); }

export function appendTimeline(request, event, detail = "", at = timestamp()) {
  return { ...request, timeline: [...(request.timeline || []), { event, detail, at }] };
}

export function createCareRequest(payload, id = `request-${Date.now()}`) {
  return appendTimeline({ id, ...payload, status: payload.householdVerified ? "MATCHING" : "VERIFICATION_PENDING", createdAt: timestamp(), proposedCaregiverId: null, clientDecision: null, caregiverDecision: null, attendance: [], feedback: [], complaints: [], replacementRequested: false }, "SUBMITTED", "Care request submitted for review.");
}

export function transitionRequest(request, status, detail) { return appendTimeline({ ...request, status }, status, detail); }
export function proposeCaregiver(request, caregiverId) { return appendTimeline({ ...request, status: "PROPOSED", proposedCaregiverId: caregiverId, clientDecision: null, caregiverDecision: null }, "PROPOSED", "A verified caregiver was proposed by operations."); }
export function decideClient(request, accepted) { return appendTimeline({ ...request, status: accepted ? "CONFIRMED" : "REJECTED", clientDecision: accepted ? "ACCEPTED" : "DECLINED" }, accepted ? "CONFIRMED" : "REJECTED", accepted ? "Client accepted the proposed placement." : "Client declined the proposed placement."); }
export function decideCaregiver(request, accepted) { return appendTimeline({ ...request, status: accepted ? "ACTIVE" : "REJECTED", caregiverDecision: accepted ? "ACCEPTED" : "DECLINED" }, accepted ? "ACTIVE" : "REJECTED", accepted ? "Caregiver accepted the assignment." : "Caregiver declined the assignment."); }
export function recordMockAttendance(request, entry) { return { ...request, attendance: [...(request.attendance || []), { ...entry, id: `attendance-${Date.now()}`, simulated: true, recordedAt: timestamp() }] }; }
