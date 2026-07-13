export function StatBlock({
  value,
  label,
  inverted = false,
}: {
  value: string;
  label: string;
  inverted?: boolean;
}) {
  return (
    <div>
      <div
        className={`text-[44px] md:text-[52px] font-black tracking-[-1.5px] leading-none ${
          inverted ? "text-white" : "text-navy"
        }`}
      >
        {value}
      </div>
      <div
        className={`mt-3 text-[13px] font-medium ${
          inverted ? "text-white/65" : "text-muted"
        }`}
      >
        {label}
      </div>
    </div>
  );
}
