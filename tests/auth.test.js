import test from "node:test";
import assert from "node:assert/strict";
import { validatePassword, validateRegistration } from "../src/utils/authValidation.js";
import { canAccessPath, getDashboardPath, ROLES } from "../src/utils/roles.js";

test("password validation requires length and character variety", () => {
  assert.equal(validatePassword("short"), "Use at least 8 characters.");
  assert.equal(validatePassword("passwordonly"), "Use uppercase, lowercase, and a number.");
  assert.equal(validatePassword("Jivaa123"), "");
});

test("registration validation catches mismatches and missing consent", () => {
  const errors = validateRegistration({ fullName: "", email: "bad", mobile: "123", password: "Jivaa123", confirmPassword: "different", terms: false });
  assert.ok(errors.fullName && errors.email && errors.mobile && errors.confirmPassword && errors.terms);
});

test("role guards limit dashboard access", () => {
  assert.equal(canAccessPath(ROLES.CLIENT, "/dashboard/client"), true);
  assert.equal(canAccessPath(ROLES.CLIENT, "/dashboard/admin"), false);
  assert.equal(canAccessPath(ROLES.OPERATIONS_ADMIN, "/dashboard/admin"), false);
  assert.equal(canAccessPath(ROLES.SUPER_ADMIN, "/dashboard/admin"), true);
  assert.equal(getDashboardPath(ROLES.CAREGIVER), "/dashboard/caregiver");
});

test("development auth supports client and caregiver flows without storing passwords", async () => {
  const makeStorage = () => { const values = new Map(); return { getItem: (key) => values.get(key) || null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key) }; };
  global.window = { sessionStorage: makeStorage(), localStorage: makeStorage() };
  const auth = await import(`../src/services/authService.js?test=${Date.now()}`);
  const client = await auth.register({ role: ROLES.CLIENT, fullName: "Test Client", email: "test-client@jivaa.test", mobile: "9876543212", password: "Jivaa123!" });
  assert.equal(client.role, ROLES.CLIENT);
  assert.equal(Object.hasOwn(client, "password"), false);
  await auth.logout();
  const caregiver = await auth.register({ role: ROLES.CAREGIVER, fullName: "Test Caregiver", email: "test-caregiver@jivaa.test", mobile: "9876543213", caregiverCategory: "NANNY", password: "Jivaa123!" });
  assert.equal(caregiver.verificationStatus, "PENDING");
  const restored = await auth.restoreSession();
  assert.equal(restored.email, "test-caregiver@jivaa.test");
  await assert.rejects(() => auth.login({ email: "test-caregiver@jivaa.test", password: "wrong" }), /incorrect/);
  await auth.logout();
  assert.equal(await auth.restoreSession(), null);
});
