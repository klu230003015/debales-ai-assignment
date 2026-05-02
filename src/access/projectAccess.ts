import type { Role, UserDTO } from "@/types/domain";

export function getProjectRole(user: UserDTO | null, projectSlug: string): Role | null {
  return user?.memberships.find((membership) => membership.projectSlug === projectSlug)?.role ?? null;
}

export function canOpenProject(user: UserDTO | null, projectSlug: string) {
  return Boolean(getProjectRole(user, projectSlug));
}

export function canOpenAdminDashboard(user: UserDTO | null, projectSlug: string) {
  return getProjectRole(user, projectSlug) === "admin";
}

export function assertProjectAccess(user: UserDTO | null, projectSlug: string) {
  if (!canOpenProject(user, projectSlug)) {
    throw Object.assign(new Error("You do not have access to this project."), { status: 403 });
  }
}

export function assertAdminAccess(user: UserDTO | null, projectSlug: string) {
  if (!canOpenAdminDashboard(user, projectSlug)) {
    throw Object.assign(new Error("Only project admins can open this dashboard."), { status: 403 });
  }
}
