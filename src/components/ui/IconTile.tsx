const paths: Record<string, string> = {
  lock: "M6 10V7a4 4 0 0 1 8 0v3M5 10h10v8H5z",
  clipboard: "M8 4h4a1 1 0 0 1 1 1v1H7V5a1 1 0 0 1 1-1ZM6 6h8v13H6zM8.5 10h5M8.5 13h5",
  eye: "M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5Z M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  key: "M8.5 12.5a4 4 0 1 1 3.9-5H18v3h-2v2h-2v-2h-1.6a4 4 0 0 1-3.9 2Z",
  shield: "M10 2.5 16.5 5v5c0 4.2-2.8 7-6.5 8.5C6.3 17 3.5 14.2 3.5 10V5L10 2.5Z M7.3 10l1.9 1.9L12.9 8",
  trash: "M4.5 6h11M8 6V4.5h4V6M6 6l.7 10.5A1 1 0 0 0 7.7 17.5h4.6a1 1 0 0 0 1-.99L14 6M8.5 9.5v5M11.5 9.5v5",
};

const tints: Record<string, string> = {
  mint: "bg-periwinkle-light text-accent",
  navy: "bg-surface text-navy",
  amber: "bg-warning-bg text-warning",
  success: "bg-success-bg text-success",
};

export function IconTile({
  icon,
  tint = "mint",
}: {
  icon: keyof typeof paths;
  tint?: keyof typeof tints;
}) {
  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${tints[tint]}`}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d={paths[icon]}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
