"use client";

import Link from "next/link";

import { useProjects } from "@/hooks/useProjects";

import { EmptyBlock, ErrorBlock, LoadingBlock } from "./StatusBlock";

export function ProjectHome() {
  const projects = useProjects();

  if (projects.isLoading || projects.isFetching) return <LoadingBlock label="Loading projects" />;
  if (projects.isError) return <ErrorBlock message={projects.error.message} />;
  if (!projects.data?.projects.length) return <EmptyBlock message="No projects are assigned to this user." />;

  return (
    <main className="mx-auto max-w-5xl px-6 py-8" data-testid="projects-home">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase text-slate-500">Multi-tenant projects</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-950">Choose a project workspace</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.data.projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.slug}/assistant`}
            className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-slate-400"
          >
            <h2 className="text-lg font-semibold text-slate-950">{project.name}</h2>
            <p className="mt-2 text-sm text-slate-600">{project.description}</p>
            <p className="mt-5 text-sm font-medium text-slate-900">Open assistant</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
