import { handleRouteError, ok } from "@/lib/http";
import { conversationParamsSchema } from "@/schemas/project";
import { getConversation } from "@/services/conversationService";
import { getCurrentUser } from "@/services/sessionService";

export async function GET(
  _request: Request,
  context: { params: Promise<{ projectSlug: string; conversationId: string }> },
) {
  try {
    const params = conversationParamsSchema.parse(await context.params);
    const user = await getCurrentUser();
    const conversation = await getConversation(user, params.projectSlug, params.conversationId);
    return ok({ conversation });
  } catch (error) {
    return handleRouteError(error);
  }
}
