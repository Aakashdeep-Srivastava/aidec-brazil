import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

const base =
  "group inline-flex items-center justify-center rounded-full font-semibold transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] whitespace-nowrap active:scale-[0.98]";

const sizes: Record<Size, string> = {
  md: "gap-3 pl-7 pr-2.5 py-2.5 text-[15px]",
  sm: "gap-2 pl-5 pr-1.5 py-1.5 text-[13px]",
};

const iconSize: Record<Size, string> = {
  md: "h-8 w-8",
  sm: "h-7 w-7",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-[0_14px_30px_-14px_rgba(21,101,255,0.65)] hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-14px_rgba(21,101,255,0.75)]",
  secondary:
    "bg-white text-navy border border-line hover:border-accent hover:-translate-y-0.5",
  ghost:
    "!gap-0 !px-0 !py-0 rounded-none text-accent underline-offset-4 hover:underline",
};

const iconWrap: Record<Variant, string> = {
  primary: "bg-white/15 text-white group-hover:bg-white/25",
  secondary: "bg-surface text-navy group-hover:bg-periwinkle-light",
  ghost: "hidden",
};

type Props = ComponentPropsWithoutRef<"a"> & {
  href: string;
  variant?: Variant;
  size?: Size;
  icon?: boolean;
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  icon = true,
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <Link
      href={href}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
      {variant !== "ghost" && icon && (
        <span
          className={`flex ${iconSize[size]} shrink-0 items-center justify-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105 ${iconWrap[variant]}`}
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M3 11L11 3M11 3H4.5M11 3V9.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </Link>
  );
}
