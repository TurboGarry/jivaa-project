export const ROLES = {
  CLIENT: "CLIENT",
  CAREGIVER: "CAREGIVER",
  OPERATIONS_ADMIN: "OPERATIONS_ADMIN",
  SUPER_ADMIN: "SUPER_ADMIN",
};

export const roleLabels = {
  [ROLES.CLIENT]: "Client",
  [ROLES.CAREGIVER]: "Caregiver",
  [ROLES.OPERATIONS_ADMIN]: "Operations Admin",
  [ROLES.SUPER_ADMIN]: "Super Admin",
};

export const dashboardPaths = {
  [ROLES.CLIENT]: "/dashboard/client",
  [ROLES.CAREGIVER]: "/dashboard/caregiver",
  [ROLES.OPERATIONS_ADMIN]: "/dashboard/operations",
  [ROLES.SUPER_ADMIN]: "/dashboard/admin",
};

export function getDashboardPath(role) {
  return dashboardPaths[role] || "/unauthorized";
}

export function canAccessPath(role, pathname) {
  if (!role || !pathname) return false;
  if (pathname === "/checkout") return role === ROLES.CLIENT;
  if (pathname.startsWith("/dashboard/client")) return role === ROLES.CLIENT;
  if (pathname.startsWith("/dashboard/caregiver")) return role === ROLES.CAREGIVER;
  if (pathname.startsWith("/dashboard/operations")) return role === ROLES.OPERATIONS_ADMIN;
  if (pathname.startsWith("/dashboard/admin")) return role === ROLES.SUPER_ADMIN;
  if (pathname.startsWith("/profile")) return [ROLES.CLIENT, ROLES.CAREGIVER].includes(role);
  return true;
}
