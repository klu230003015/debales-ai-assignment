import { handleRouteError, ok } from "@/lib/http";
import { conversationParamsSchema, sendMessageSchema } from "@/schemas/project";
import { sendConversationMessage } from "@/services/conversationService";
import { getCurrentUser } from "@/services/sessionService";

export async function POST(
  request: Request,
  context: { params: Promise<{ projectSlug: string; conversationId: string }> },
) {
  try {
    const params = conversationParamsSchema.parse(await context.params);
    const body = sendMessageSchema.parse(await request.json());
    const user = await getCurrentUser();
    const conversation = await sendConversationMessage(
      user,
      params.projectSlug,
      params.conversationId,
      body.content,
    );
    return ok({ conversation });
  } catch (error) {
    return handleRouteError(error);
  }
}
