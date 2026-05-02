"use client";

import { useQuery } from "@tanstack/react-query";

import { apiFetch } from "@/lib/apiClient";
import type { ProductInstanceDTO, ProjectDTO, UserDTO } from "@/types/domain";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: () => apiFetch<{ projects: ProjectDTO[] }>("/api/projects"),
    retry: 1,
  });
}

export function useProjectContext(projectSlug: string) {
  return useQuery({
    queryKey: ["project", projectSlug],
    queryFn: () =>
      apiFetch<{
        project: ProjectDTO;
        productInstance: ProductInstanceDTO;
        currentUser: UserDTO;
      }>(`/api/projects/${projectSlug}`),
    enabled: Boolean(projectSlug),
    retry: 1,
  });
}
