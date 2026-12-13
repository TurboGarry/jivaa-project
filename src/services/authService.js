const API_BASE = (typeof import.meta.env !== "undefined" ? import.meta.env.VITE_AUTH_API_URL : undefined)?.replace(/\/$/, "");
export const isMockAuth = !API_BASE;

const SESSION_KEY = "jivaa.auth.session";
const REMEMBERED_SESSION_KEY = "jivaa.auth.remembered-session";

// Development-only accounts. The mock never stores passwords in browser storage.
const mockUsers = [
  { id: "demo-client", fullName: "Demo Client", email: "client@jivaa.demo", mobile: "9876543210", role: "CLIENT", householdVerification: "NOT_STARTED" },
  { id: "demo-caregiver", fullName: "Demo Caregiver", email: "caregiver@jivaa.demo", mobile: "9876543211", caregiverCategory: "NANNY", role: "CAREGIVER", verificationStatus: "PENDING" },
  { id: "demo-operations", fullName: "Demo Operations Admin", email: "operations@jivaa.demo", role: "OPERATIONS_ADMIN" },
  { id: "demo-super", fullName: "Demo Super Admin", email: "admin@jivaa.demo", role: "SUPER_ADMIN" },
];
const mockPasswords = {
  "client@jivaa.demo": "JivaaDemo123!",
  "caregiver@jivaa.demo": "JivaaDemo123!",
  "operations@jivaa.demo": "JivaaDemo123!",
  "admin@jivaa.demo": "JivaaDemo123!",
};
const mockRegistrations = [];

function getStorage(key, storage = window.sessionStorage) {
  try { return JSON.parse(storage.getItem(key) || "null"); } catch { return null; }
}

function saveSession(user, remember) {
  const serialized = JSON.stringify(user);
  window.sessionStorage.setItem(SESSION_KEY, serialized);
  if (remember) window.localStorage.setItem(REMEMBERED_SESSION_KEY, serialized);
  else window.localStorage.removeItem(REMEMBERED_SESSION_KEY);
}

function clearSession() {
  window.sessionStorage.removeItem(SESSION_KEY);
  window.localStorage.removeItem(REMEMBERED_SESSION_KEY);
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || "We could not complete that request.");
  return body;
}

export async function restoreSession() {
  if (!isMockAuth) return request("/auth/me").then((body) => body.user || body);
  return getStorage(SESSION_KEY) || getStorage(REMEMBERED_SESSION_KEY, window.localStorage);
}

export async function login(credentials) {
  if (!isMockAuth) {
    const body = await request("/auth/login", { method: "POST", body: JSON.stringify(credentials) });
    return body.user || body;
  }
  const email = credentials.email.trim().toLowerCase();
  const user = [...mockUsers, ...mockRegistrations].find((item) => item.email === email);
  const password = mockPasswords[email] || mockRegistrations.find((item) => item.email === email)?.__mockPassword;
  if (!user || password !== credentials.password) throw new Error("Email or password is incorrect.");
  const safeUser = { ...user }; delete safeUser.__mockPassword;
  saveSession(safeUser, credentials.remember);
  return safeUser;
}

export async function register({ role, ...profile }) {
  if (!isMockAuth) {
    const endpoint = role === "CAREGIVER" ? "/auth/register/caregiver" : "/auth/register/client";
    const body = await request(endpoint, { method: "POST", body: JSON.stringify(profile) });
    return body.user || body;
  }
  const email = profile.email.trim().toLowerCase();
  if ([...mockUsers, ...mockRegistrations].some((item) => item.email === email)) throw new Error("An account with this email already exists.");
  const user = { id: `mock-${Date.now()}`, ...profile, email, role, ...(role === "CAREGIVER" ? { verificationStatus: "PENDING" } : { householdVerification: "NOT_STARTED" }) };
  mockRegistrations.push({ ...user, __mockPassword: profile.password });
  const safeUser = { ...user }; delete safeUser.password;
  saveSession(safeUser, true);
  return safeUser;
}

export async function logout() {
  if (!isMockAuth) await request("/auth/logout", { method: "POST" });
  clearSession();
}

export async function updateProfile(profile) {
  if (!isMockAuth) {
    const body = await request("/auth/me", { method: "PATCH", body: JSON.stringify(profile) });
    return body.user || body;
  }
  const current = await restoreSession();
  const next = { ...current, ...profile };
  saveSession(next, true);
  return next;
}

export async function requestPasswordReset(email) {
  if (isMockAuth) throw new Error("Password reset is unavailable until a backend auth service is connected.");
  return request("/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
}

export const demoCredentials = isMockAuth ? { email: "admin@jivaa.demo", password: "JivaaDemo123!" } : null;
