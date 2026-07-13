export function Eyebrow({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-current/15 bg-current/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-accent mb-5">
      {children}
    </span>
  );
}
