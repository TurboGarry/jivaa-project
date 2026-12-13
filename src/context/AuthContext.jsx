import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import * as authService from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    authService.restoreSession().then((restored) => {
      if (active) { setUser(restored); setStatus(restored ? "authenticated" : "unauthenticated"); }
    }).catch(() => { if (active) setStatus("unauthenticated"); });
    return () => { active = false; };
  }, []);

  const login = useCallback(async (credentials) => {
    setError("");
    try { const next = await authService.login(credentials); setUser(next); setStatus("authenticated"); return next; }
    catch (cause) { const message = cause.message || "We could not sign you in."; setError(message); throw new Error(message); }
  }, []);

  const register = useCallback(async (payload) => {
    setError("");
    try { const next = await authService.register(payload); setUser(next); setStatus("authenticated"); return next; }
    catch (cause) { const message = cause.message || "We could not create your account."; setError(message); throw new Error(message); }
  }, []);

  const logout = useCallback(async () => { await authService.logout(); setUser(null); setStatus("unauthenticated"); }, []);
  const updateProfile = useCallback(async (profile) => { const next = await authService.updateProfile(profile); setUser(next); return next; }, []);
  const value = useMemo(() => ({ user, role: user?.role || null, status, isLoading: status === "loading", isAuthenticated: status === "authenticated", error, login, register, logout, updateProfile, isMockAuth: authService.isMockAuth }), [user, status, error, login, register, logout, updateProfile]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
