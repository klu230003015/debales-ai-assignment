import { handleRouteError, ok } from "@/lib/http";
import { projectSlugSchema, updateDashboardConfigSchema } from "@/schemas/project";
import { getDashboardConfig, updateDashboardConfig } from "@/services/dashboardService";
import { getCurrentUser } from "@/services/sessionService";

export async function GET(_request: Request, context: { params: Promise<{ projectSlug: string }> }) {
  try {
    const params = projectSlugSchema.parse(await context.params);
    const user = await getCurrentUser();
    const config = await getDashboardConfig(user, params.projectSlug);
    return ok({ config });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PATCH(request: Request, context: { params: Promise<{ projectSlug: string }> }) {
  try {
    const params = projectSlugSchema.parse(await context.params);
    const patch = updateDashboardConfigSchema.parse(await request.json());
    const user = await getCurrentUser();
    const config = await updateDashboardConfig(user, params.projectSlug, patch);
    return ok({ config });
  } catch (error) {
    return handleRouteError(error);
  }
}
