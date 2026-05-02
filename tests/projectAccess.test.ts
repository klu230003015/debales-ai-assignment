import { describe, expect, it } from "vitest";

import { canOpenAdminDashboard, canOpenProject } from "@/access/projectAccess";
import type { UserDTO } from "@/types/domain";

const user: UserDTO = {
  id: "user-1",
  name: "Demo User",
  email: "demo@test.local",
  memberships: [
    { projectSlug: "acme-retail", role: "admin" },
    { projectSlug: "northstar-crm", role: "member" },
  ],
};

describe("project access rules", () => {
  it("allows project members to open assigned projects", () => {
    expect(canOpenProject(user, "acme-retail")).toBe(true);
    expect(canOpenProject(user, "northstar-crm")).toBe(true);
  });

  it("blocks users from projects they are not assigned to", () => {
    expect(canOpenProject(user, "unknown-project")).toBe(false);
  });

  it("only allows admins to open the admin dashboard", () => {
    expect(canOpenAdminDashboard(user, "acme-retail")).toBe(true);
    expect(canOpenAdminDashboard(user, "northstar-crm")).toBe(false);
  });
});
