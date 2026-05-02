"use client";

import { useSession, useSwitchUser } from "@/hooks/useSession";

export function SessionBar() {
  const session = useSession();
  const switchUser = useSwitchUser();

  if (session.isLoading) return <div className="h-10 rounded-md bg-slate-100" />;
  if (session.isError || !session.data) return null;

  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3">
      <div>
        <p className="text-sm font-semibold text-slate-950">Debales AI Assistant</p>
        <p className="text-xs text-slate-500">Demo session with server-side project authorization</p>
      </div>
      <label className="flex items-center gap-2 text-xs text-slate-600">
        Login as
        <select
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900"
          value={session.data.currentUser?.id ?? ""}
          onChange={(event) => switchUser.mutate(event.target.value)}
        >
          {session.data.users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
