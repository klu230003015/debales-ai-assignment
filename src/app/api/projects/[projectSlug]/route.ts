import { handleRouteError, ok } from "@/lib/http";
import { projectSlugSchema } from "@/schemas/project";
import { getProjectContext } from "@/services/projectService";
import { getCurrentUser } from "@/services/sessionService";

export async function GET(_request: Request, context: { params: Promise<{ projectSlug: string }> }) {
  try {
    const params = projectSlugSchema.parse(await context.params);
    const user = await getCurrentUser();
    const project = await getProjectContext(user, params.projectSlug);
    return ok(project);
  } catch (error) {
    return handleRouteError(error);
  }
}
