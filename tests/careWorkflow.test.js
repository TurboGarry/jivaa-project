import test from "node:test";
import assert from "node:assert/strict";
import { createCareRequest, decideCaregiver, decideClient, proposeCaregiver, recordMockAttendance } from "../src/utils/careWorkflow.js";

test("mock caregiver hiring workflow reaches active placement", () => {
  let request = createCareRequest({ clientId: "client-1", clientName: "Test Client", caregiverType: "NANNY", location: "Bengaluru", householdVerified: true }, "flow-test");
  assert.equal(request.status, "MATCHING");
  request = proposeCaregiver(request, "caregiver-1");
  assert.equal(request.status, "PROPOSED");
  request = decideClient(request, true);
  assert.equal(request.status, "CONFIRMED");
  request = decideCaregiver(request, true);
  assert.equal(request.status, "ACTIVE");
  request = recordMockAttendance(request, { actor: "CAREGIVER", type: "CHECK_IN" });
  assert.equal(request.attendance.length, 1);
  assert.equal(request.attendance[0].simulated, true);
  assert.deepEqual(request.timeline.map((event) => event.event), ["SUBMITTED", "PROPOSED", "CONFIRMED", "ACTIVE"]);
});
