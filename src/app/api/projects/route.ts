import { handleRouteError, ok } from "@/lib/http";
import { listProjectsForUser } from "@/services/projectService";
import { getCurrentUser } from "@/services/sessionService";

export async function GET() {
  try {
    const user = await getCurrentUser();
    const projects = await listProjectsForUser(user);
    return ok({ projects });
  } catch (error) {
    return handleRouteError(error);
  }
}
