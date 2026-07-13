import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

export function Logo({
  inverted = false,
  locale = "pt",
}: {
  inverted?: boolean;
  locale?: Locale;
}) {
  return (
    <Link
      href={`/${locale}`}
      className="flex items-center gap-2.5 shrink-0"
      aria-label="AIDEC — Início"
    >
      <span className="relative h-9 w-9 overflow-hidden rounded-[10px] ring-1 ring-black/5 shrink-0">
        <Image
          src="/logo-mark.png"
          alt=""
          fill
          sizes="36px"
          className="object-cover"
          priority
        />
      </span>
      <span
        className={`text-[20px] font-extrabold tracking-tight ${
          inverted ? "text-white" : "text-navy"
        }`}
      >
        AIDEC
      </span>
    </Link>
  );
}
