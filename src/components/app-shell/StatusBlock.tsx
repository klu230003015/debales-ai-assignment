export function LoadingBlock({ label = "Loading" }: { label?: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600" data-testid="loading-state">
      {label}...
    </div>
  );
}

export function ErrorBlock({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-700" data-testid="error-state">
      {message}
    </div>
  );
}

export function EmptyBlock({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600" data-testid="empty-state">
      {message}
    </div>
  );
}
