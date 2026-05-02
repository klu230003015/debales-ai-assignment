"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

import { EmptyBlock, ErrorBlock, LoadingBlock } from "@/components/app-shell/StatusBlock";
import {
  useConversation,
  useConversations,
  useCreateConversation,
  useSendMessage,
} from "@/hooks/useConversations";
import { useProjectContext } from "@/hooks/useProjects";

function roleClass(role: string) {
  if (role === "user") return "ml-auto bg-slate-950 text-white";
  if (role === "step") return "mx-auto border border-dashed border-amber-300 bg-amber-50 text-amber-800";
  return "mr-auto border border-slate-200 bg-white text-slate-800";
}

export function ChatWorkspace({
  projectSlug,
  conversationId,
}: {
  projectSlug: string;
  conversationId?: string;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState("");
  const project = useProjectContext(projectSlug);
  const conversations = useConversations(projectSlug);
  const conversation = useConversation(projectSlug, conversationId);
  const createConversation = useCreateConversation(projectSlug);
  const sendMessage = useSendMessage(projectSlug, conversationId);

  const activeConversation = conversation.data?.conversation;
  const role = useMemo(
    () => project.data?.currentUser.memberships.find((membership) => membership.projectSlug === projectSlug)?.role,
    [project.data, projectSlug],
  );

  async function handleNewChat() {
    const created = await createConversation.mutateAsync("New sales chat");
    router.push(`/projects/${projectSlug}/assistant/${created.conversation.id}`);
  }

  async function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.trim() || !conversationId) return;
    const content = draft.trim();
    setDraft("");
    await sendMessage.mutateAsync(content);
  }

  if (project.isLoading || conversations.isLoading) return <LoadingBlock label="Loading assistant" />;
  if (project.isError) return <ErrorBlock message={project.error.message} />;
  if (conversations.isError) return <ErrorBlock message={conversations.error.message} />;

  return (
    <main className="grid min-h-[calc(100vh-57px)] grid-cols-1 bg-slate-100 lg:grid-cols-[290px_1fr]" data-testid="chat-shell">
      <aside className="border-r border-slate-200 bg-white p-4">
        <div className="mb-4">
          <p className="text-xs uppercase text-slate-500">{project.data?.productInstance.productType}</p>
          <h1 className="text-lg font-semibold text-slate-950">{project.data?.project.name}</h1>
          <p className="mt-1 text-xs text-slate-500">Role: {role}</p>
        </div>
        <button
          className="mb-4 w-full rounded-md bg-slate-950 px-3 py-2 text-sm font-medium text-white disabled:opacity-60"
          onClick={handleNewChat}
          disabled={createConversation.isPending}
        >
          New chat
        </button>
        <nav className="space-y-2" aria-label="Conversations">
          {conversations.data?.conversations.map((item) => (
            <Link
              key={item.id}
              href={`/projects/${projectSlug}/assistant/${item.id}`}
              className={`block rounded-md px-3 py-2 text-sm ${
                item.id === conversationId ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {item.title}
            </Link>
          ))}
        </nav>
        <div className="mt-6 border-t border-slate-200 pt-4">
          <Link className="text-sm font-medium text-slate-800 hover:text-slate-950" href={`/projects/${projectSlug}/admin`}>
            Admin dashboard
          </Link>
          <Link className="mt-2 block text-sm text-slate-500 hover:text-slate-800" href="/">
            Switch project
          </Link>
        </div>
      </aside>

      <section className="flex min-h-[calc(100vh-57px)] flex-col">
        <header className="border-b border-slate-200 bg-white px-5 py-4">
          <h2 className="font-semibold text-slate-950">{activeConversation?.title ?? "Assistant workspace"}</h2>
          <p className="text-sm text-slate-500">
            Shopify: {project.data?.productInstance.integrations.shopify ? "enabled" : "disabled"} | CRM:{" "}
            {project.data?.productInstance.integrations.crm ? "enabled" : "disabled"}
          </p>
        </header>

        <div className="flex-1 space-y-3 overflow-y-auto p-5" data-testid="message-list">
          {!conversationId ? (
            <EmptyBlock message="Create a new chat or choose an existing conversation." />
          ) : conversation.isLoading ? (
            <LoadingBlock label="Loading conversation" />
          ) : conversation.isError ? (
            <ErrorBlock message={conversation.error.message} />
          ) : (
            activeConversation?.messages.map((message) => (
              <div key={message.id} className={`max-w-3xl rounded-lg px-4 py-3 text-sm ${roleClass(message.role)}`}>
                {message.role === "step" && <p className="mb-1 text-xs font-semibold uppercase">Step</p>}
                <p className="whitespace-pre-wrap leading-6">{message.content}</p>
              </div>
            ))
          )}
          {sendMessage.isPending && (
            <div className="mr-auto rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
              Assistant is checking integrations and composing a response...
            </div>
          )}
        </div>

        <form className="border-t border-slate-200 bg-white p-4" onSubmit={handleSend}>
          <div className="flex gap-3">
            <input
              className="min-h-11 flex-1 rounded-md border border-slate-300 px-3 text-sm text-slate-900 outline-none focus:border-slate-700"
              placeholder="Ask about carts, leads, follow-ups, or revenue risk..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={!conversationId || sendMessage.isPending}
            />
            <button
              className="rounded-md bg-slate-950 px-5 text-sm font-medium text-white disabled:opacity-50"
              disabled={!conversationId || !draft.trim() || sendMessage.isPending}
            >
              Send
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
