import { ChatWorkspace } from "@/components/chat/ChatWorkspace";

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ projectSlug: string; conversationId: string }>;
}) {
  const { projectSlug, conversationId } = await params;
  return <ChatWorkspace projectSlug={projectSlug} conversationId={conversationId} />;
}
