import { handleRouteError, ok } from "@/lib/http";
import { createConversationSchema, projectSlugSchema } from "@/schemas/project";
import { createConversation, listConversations } from "@/services/conversationService";
import { getCurrentUser } from "@/services/sessionService";

export async function GET(_request: Request, context: { params: Promise<{ projectSlug: string }> }) {
  try {
    const params = projectSlugSchema.parse(await context.params);
    const user = await getCurrentUser();
    const conversations = await listConversations(user, params.projectSlug);
    return ok({ conversations });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request, context: { params: Promise<{ projectSlug: string }> }) {
  try {
    const params = projectSlugSchema.parse(await context.params);
    const body = createConversationSchema.parse(await request.json().catch(() => ({})));
    const user = await getCurrentUser();
    const conversation = await createConversation(user, params.projectSlug, body.title);
    return ok({ conversation }, { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}
