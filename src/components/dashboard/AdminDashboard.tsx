"use client";

import Link from "next/link";

import { ErrorBlock, LoadingBlock } from "@/components/app-shell/StatusBlock";
import { useDashboardConfig, useUpdateDashboardConfig } from "@/hooks/useDashboard";
import type { DashboardWidget } from "@/types/domain";

type IntegrationStatusItem = {
  name: string;
  enabled: boolean;
};

function Widget({ widget }: { widget: DashboardWidget }) {
  if (!widget.enabled) return null;

  if (widget.type === "metric") {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="text-sm text-slate-500">{widget.title}</p>
        <p className="mt-2 text-2xl font-semibold text-slate-950">{String(widget.data.value ?? "-")}</p>
        <p className="mt-1 text-xs text-slate-500">{String(widget.data.caption ?? "")}</p>
      </div>
    );
  }

  if (widget.type === "list") {
    const items = Array.isArray(widget.data.items) ? widget.data.items : [];
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="font-medium text-slate-950">{widget.title}</p>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          {items.map((item, index) => (
            <li key={`${widget.id}-${index}`} className="rounded-md bg-slate-50 px-3 py-2">
              {String(item)}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (widget.type === "integration-status") {
    const integrations = Array.isArray(widget.data.integrations) ? widget.data.integrations : [];
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <p className="font-medium text-slate-950">{widget.title}</p>
        <div className="mt-3 grid gap-2">
          {(integrations as IntegrationStatusItem[]).map((integration) => (
            <div key={integration.name} className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2">
              <span className="text-sm text-slate-700">{integration.name}</span>
              <span className={`text-xs font-semibold ${integration.enabled ? "text-emerald-700" : "text-red-700"}`}>
                {integration.enabled ? "Enabled" : "Disabled"}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <p className="font-medium text-slate-950">{widget.title}</p>
      <p className="mt-2 text-sm text-slate-600">{String(widget.data.text ?? "No activity yet.")}</p>
    </div>
  );
}

export function AdminDashboard({ projectSlug }: { projectSlug: string }) {
  const dashboard = useDashboardConfig(projectSlug);
  const updateDashboard = useUpdateDashboardConfig(projectSlug);

  if (dashboard.isLoading) return <LoadingBlock label="Loading admin dashboard" />;
  if (dashboard.isError) return <ErrorBlock message={dashboard.error.message} />;

  const config = dashboard.data?.config;
  const sections = [...(config?.sections ?? [])].sort((a, b) => a.order - b.order);

  function renameDashboard() {
    if (!config) return;
    updateDashboard.mutate({
      title: config.title.includes("Updated")
        ? "AI Sales Assistant Admin"
        : "AI Sales Assistant Admin - Updated from UI",
    });
  }

  return (
    <main className="min-h-[calc(100vh-57px)] bg-slate-100 p-6" data-testid="admin-dashboard">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase text-slate-500">MongoDB-driven admin dashboard</p>
            <h1 className="text-2xl font-semibold text-slate-950">{config?.title}</h1>
            <p className="mt-1 text-sm text-slate-500">Updated by {config?.updatedBy}</p>
          </div>
          <div className="flex gap-2">
            <button
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 disabled:opacity-50"
              onClick={renameDashboard}
              disabled={updateDashboard.isPending}
            >
              Rename in MongoDB
            </button>
            <Link className="rounded-md bg-slate-950 px-3 py-2 text-sm text-white" href={`/projects/${projectSlug}/assistant`}>
              Back to chat
            </Link>
          </div>
        </div>

        <div className="space-y-5">
          {sections.map((section) => (
            <section key={section.id} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-4">
                <h2 className="font-semibold text-slate-950">{section.title}</h2>
                {section.description && <p className="mt-1 text-sm text-slate-500">{section.description}</p>}
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {[...section.widgets]
                  .sort((a, b) => a.order - b.order)
                  .map((widget) => (
                    <Widget key={widget.id} widget={widget} />
                  ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
