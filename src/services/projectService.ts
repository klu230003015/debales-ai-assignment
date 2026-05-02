import { assertProjectAccess } from "@/access/projectAccess";
import { connectDb } from "@/lib/db";
import { serializeProductInstance, serializeProject } from "@/lib/serializers";
import { ProductInstanceModel, ProjectModel } from "@/models/schemas";
import type { UserDTO } from "@/types/domain";

export async function listProjectsForUser(user: UserDTO | null) {
  await connectDb();
  if (!user) return [];

  const slugs = user.memberships.map((membership) => membership.projectSlug);
  const projects = await ProjectModel.find({ slug: { $in: slugs } }).sort({ name: 1 }).lean();
  return projects.map(serializeProject);
}

export async function getProjectContext(user: UserDTO | null, projectSlug: string) {
  assertProjectAccess(user, projectSlug);
  await connectDb();

  const project = await ProjectModel.findOne({ slug: projectSlug }).lean();
  if (!project) throw Object.assign(new Error("Project not found."), { status: 404 });

  const productInstance = await ProductInstanceModel.findOne({ projectSlug }).lean();
  if (!productInstance) throw Object.assign(new Error("Product instance not found."), { status: 404 });

  return {
    project: serializeProject(project),
    productInstance: serializeProductInstance(productInstance),
    currentUser: user,
  };
}
