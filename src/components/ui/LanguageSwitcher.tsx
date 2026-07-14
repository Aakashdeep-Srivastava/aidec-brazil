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
  className = "",
}: {
  locale: Locale;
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
      className={`inline-flex items-center rounded-full border border-line bg-white p-0.5 text-[12px] font-semibold ${className}`}
    >
      {(["pt", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => switchTo(l)}
          aria-current={locale === l}
          className={`cursor-pointer rounded-full px-3 py-2 transition-colors duration-300 ${
            locale === l ? "bg-navy text-white" : "text-muted hover:text-navy"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
