"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiFetch } from "@/lib/apiClient";
import type { ConversationDTO } from "@/types/domain";

export function useConversations(projectSlug: string) {
  return useQuery({
    queryKey: ["conversations", projectSlug],
    queryFn: () => apiFetch<{ conversations: ConversationDTO[] }>(`/api/projects/${projectSlug}/conversations`),
    enabled: Boolean(projectSlug),
    retry: 1,
  });
}

export function useConversation(projectSlug: string, conversationId?: string) {
  return useQuery({
    queryKey: ["conversation", projectSlug, conversationId],
    queryFn: () =>
      apiFetch<{ conversation: ConversationDTO }>(
        `/api/projects/${projectSlug}/conversations/${conversationId}`,
      ),
    enabled: Boolean(projectSlug && conversationId),
    retry: 1,
  });
}

export function useCreateConversation(projectSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (title?: string) =>
      apiFetch<{ conversation: ConversationDTO }>(`/api/projects/${projectSlug}/conversations`, {
        method: "POST",
        body: JSON.stringify({ title }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations", projectSlug] });
    },
  });
}

export function useSendMessage(projectSlug: string, conversationId?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (content: string) =>
      apiFetch<{ conversation: ConversationDTO }>(
        `/api/projects/${projectSlug}/conversations/${conversationId}/messages`,
        {
          method: "POST",
          body: JSON.stringify({ content }),
        },
      ),
    onSuccess: (data) => {
      queryClient.setQueryData(["conversation", projectSlug, conversationId], data);
      queryClient.invalidateQueries({ queryKey: ["conversations", projectSlug] });
    },
  });
}
