import { assertAdminAccess } from "@/access/projectAccess";
import { connectDb } from "@/lib/db";
import { serializeDashboardConfig } from "@/lib/serializers";
import { DashboardConfigModel } from "@/models/schemas";
import type { DashboardConfig, UserDTO } from "@/types/domain";

export async function getDashboardConfig(user: UserDTO | null, projectSlug: string) {
  assertAdminAccess(user, projectSlug);
  await connectDb();

  const config = await DashboardConfigModel.findOne({ projectSlug }).lean();
  if (!config) throw Object.assign(new Error("Dashboard config not found."), { status: 404 });
  return serializeDashboardConfig(config);
}

export async function updateDashboardConfig(
  user: UserDTO | null,
  projectSlug: string,
  patch: Partial<DashboardConfig>,
) {
  assertAdminAccess(user, projectSlug);
  await connectDb();

  const config = await DashboardConfigModel.findOneAndUpdate(
    { projectSlug },
    { $set: { ...patch, updatedBy: user?.email ?? "unknown" } },
    { new: true },
  ).lean();

  if (!config) throw Object.assign(new Error("Dashboard config not found."), { status: 404 });
  return serializeDashboardConfig(config);
}
