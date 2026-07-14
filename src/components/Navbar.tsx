"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { LanguageSwitcher } from "./ui/LanguageSwitcher";
import { nav } from "@/i18n/site";
import type { Locale } from "@/i18n/config";

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const t = nav[locale];

  const href = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl shadow-[0_1px_0_rgba(36,40,65,0.06)]">
      <Container className="flex h-[76px] items-center justify-between">
        <Logo locale={locale} />

        <nav className="hidden lg:flex items-center gap-8">
          {t.links.map((link) => {
            const target = href(link.href);
            const active = pathname === target;
            return (
              <Link
                key={link.href}
                href={target}
                className={`group relative py-1 text-[15px] font-medium transition-colors duration-300 ${
                  active ? "text-accent" : "text-navy hover:text-accent"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher locale={locale} />
          <Button href={href("/contato")}>{t.cta}</Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher locale={locale} />
          <button
            type="button"
            aria-label={t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] border border-line"
          >
            <span className="sr-only">Menu</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path d="M4 4L16 16M16 4L4 16" stroke="#0D1B2A" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M2 5H18M2 10H18M2 15H18" stroke="#0D1B2A" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <div className="lg:hidden border-t border-line bg-white">
          <Container className="flex flex-col gap-1 py-4">
            {t.links.map((link) => (
              <Link
                key={link.href}
                href={href(link.href)}
                onClick={() => setOpen(false)}
                className="rounded-[10px] px-3 py-3 text-[15px] font-medium text-navy hover:bg-surface"
              >
                {link.label}
              </Link>
            ))}
            <Button href={href("/contato")} className="mt-2 justify-center">
              {t.cta}
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
