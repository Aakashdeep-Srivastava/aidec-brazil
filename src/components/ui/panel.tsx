import { ReactNode } from "react";

export function Panel({
  children,
  accent = false,
  className = "",
}: {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}) {
  return (
    <div className="h-full rounded-[1.75rem] bg-black/[0.02] p-1.5 ring-1 ring-black/5">
      <div
        className={`h-full rounded-[calc(1.75rem-0.375rem)] border p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(36,40,65,0.28)] ${
          accent
            ? "bg-periwinkle-light border-periwinkle"
            : "bg-white border-line"
        } ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
