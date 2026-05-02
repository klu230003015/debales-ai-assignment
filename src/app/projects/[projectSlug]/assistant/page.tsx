import { ChatWorkspace } from "@/components/chat/ChatWorkspace";

export default async function AssistantPage({ params }: { params: Promise<{ projectSlug: string }> }) {
  const { projectSlug } = await params;
  return <ChatWorkspace projectSlug={projectSlug} />;
}
