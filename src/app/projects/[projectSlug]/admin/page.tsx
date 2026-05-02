import { AdminDashboard } from "@/components/dashboard/AdminDashboard";

export default async function AdminPage({ params }: { params: Promise<{ projectSlug: string }> }) {
  const { projectSlug } = await params;
  return <AdminDashboard projectSlug={projectSlug} />;
}
