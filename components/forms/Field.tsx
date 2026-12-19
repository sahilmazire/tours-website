import type { ReactNode } from "react";

export const inputClass = "min-h-[48px] w-full rounded-sm border border-line bg-white px-3 text-ink aria-[invalid=true]:border-red-700";

export function Field({ id, label, error, children, hint }: { id: string; label: string; error?: string; children: ReactNode; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
      <p id={`${id}-err`} role={error ? "alert" : undefined} className="mt-1 min-h-[1.25rem] text-sm text-red-700">{error}</p>
    </div>
  );
}
