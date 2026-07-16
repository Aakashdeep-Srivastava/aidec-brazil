import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { Wordmark } from "./ui/Wordmark";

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
      <span className="relative h-9 w-9 shrink-0">
        <Image
          src={inverted ? "/logo-mark-light.png" : "/logo-mark.png"}
          alt=""
          fill
          sizes="36px"
          className="object-contain"
          priority
        />
      </span>
      <Wordmark />
    </Link>
  );
}
