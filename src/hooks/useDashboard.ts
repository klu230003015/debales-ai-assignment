"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiFetch } from "@/lib/apiClient";
import type { DashboardConfig } from "@/types/domain";

export function useDashboardConfig(projectSlug: string) {
  return useQuery({
    queryKey: ["dashboard", projectSlug],
    queryFn: () => apiFetch<{ config: DashboardConfig }>(`/api/projects/${projectSlug}/admin/dashboard`),
    enabled: Boolean(projectSlug),
    retry: 1,
  });
}

export function useUpdateDashboardConfig(projectSlug: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (patch: Partial<DashboardConfig>) =>
      apiFetch<{ config: DashboardConfig }>(`/api/projects/${projectSlug}/admin/dashboard`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dashboard", projectSlug] });
    },
  });
}
