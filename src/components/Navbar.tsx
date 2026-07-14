"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Logo } from "./Logo";
import { Button } from "./ui/Button";
import { LanguageSwitcher } from "./ui/LanguageSwitcher";
import { nav } from "@/i18n/site";
import type { Locale } from "@/i18n/config";

gsap.registerPlugin(useGSAP);

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const t = nav[locale];
  const headerRef = useRef<HTMLElement>(null);

  const href = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  const { contextSafe } = useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".nav-pill", { y: -22, autoAlpha: 0, duration: 0.7 }).from(
        ".nav-item",
        { y: -10, autoAlpha: 0, stagger: 0.06, duration: 0.45 },
        "-=0.35"
      );
    },
    { scope: headerRef }
  );

  const onEnter = contextSafe((e: React.MouseEvent<HTMLAnchorElement>) => {
    const underline = e.currentTarget.querySelector(".nav-underline");
    if (!underline) return;
    gsap.to(underline, {
      scaleX: 1,
      transformOrigin: "left center",
      duration: 0.35,
      ease: "power2.out",
    });
  });

  const onLeave = contextSafe((e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.currentTarget.dataset.active === "true") return;
    const underline = e.currentTarget.querySelector(".nav-underline");
    if (!underline) return;
    gsap.to(underline, {
      scaleX: 0,
      transformOrigin: "right center",
      duration: 0.3,
      ease: "power2.in",
    });
  });

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="nav-pill flex h-[52px] items-center justify-between gap-4 rounded-full border border-white/40 bg-white/75 pl-5 pr-2 shadow-[0_8px_30px_-14px_rgba(13,27,42,0.3)] backdrop-blur-xl">
          <span className="nav-item">
            <Logo locale={locale} />
          </span>

          <nav className="hidden lg:flex items-center gap-7">
            {t.links.map((link) => {
              const target = href(link.href);
              const active = pathname === target;
              return (
                <Link
                  key={link.href}
                  href={target}
                  data-active={active}
                  onMouseEnter={onEnter}
                  onMouseLeave={onLeave}
                  className={`nav-item group relative py-1 text-[14px] font-medium transition-colors duration-300 ${
                    active ? "text-accent" : "text-navy/80 hover:text-accent"
                  }`}
                >
                  {link.label}
                  <span
                    className="nav-underline absolute -bottom-0.5 left-0 h-px w-full bg-accent"
                    style={{ transform: active ? "scaleX(1)" : "scaleX(0)" }}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <span className="nav-item">
              <LanguageSwitcher locale={locale} />
            </span>
            <span className="nav-item">
              <Button href={href("/contato")} className="py-2 text-[14px]">
                {t.cta}
              </Button>
            </span>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher locale={locale} />
            <button
              type="button"
              aria-label={t.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white/60"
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
        </div>

        {open && (
          <div className="mt-2 rounded-3xl border border-white/40 bg-white/90 p-3 shadow-[0_20px_50px_-20px_rgba(13,27,42,0.4)] backdrop-blur-xl lg:hidden">
            <div className="flex flex-col gap-1">
              {t.links.map((link) => (
                <Link
                  key={link.href}
                  href={href(link.href)}
                  onClick={() => setOpen(false)}
                  className="rounded-full px-4 py-3 text-[15px] font-medium text-navy hover:bg-surface"
                >
                  {link.label}
                </Link>
              ))}
              <Button href={href("/contato")} className="mt-2 justify-center">
                {t.cta}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
