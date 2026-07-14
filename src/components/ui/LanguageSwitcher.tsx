"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/i18n/config";

function stripLocale(pathname: string) {
  const parts = pathname.split("/");
  parts.splice(1, 1);
  return parts.join("/") || "/";
}

export function LanguageSwitcher({
  locale,
  light = false,
  className = "",
}: {
  locale: Locale;
  light?: boolean;
  className?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const rest = stripLocale(pathname);

  function switchTo(next: Locale) {
    document.cookie = `NEXT_LOCALE=${next};path=/;max-age=${60 * 60 * 24 * 365}`;
    router.push(`/${next}${rest === "/" ? "" : rest}`);
  }

  return (
    <div
      className={`inline-flex items-center rounded-full border p-0.5 text-[12px] font-semibold transition-colors duration-300 ${
        light ? "border-white/30 bg-white/10" : "border-line bg-white"
      } ${className}`}
    >
      {(["pt", "en"] as const).map((l) => {
        const active = locale === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => switchTo(l)}
            aria-current={active}
            className={`cursor-pointer rounded-full px-3 py-1.5 transition-colors duration-300 ${
              active
                ? "bg-white text-navy"
                : light
                  ? "text-white/70 hover:text-white"
                  : "text-muted hover:text-navy"
            }`}
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
