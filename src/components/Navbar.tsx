"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Logo } from "./Logo";
import { Button } from "./ui/Button";
import { Container } from "./ui/Container";
import { LanguageSwitcher } from "./ui/LanguageSwitcher";
import { nav } from "@/i18n/site";
import type { Locale } from "@/i18n/config";

gsap.registerPlugin(useGSAP);

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = nav[locale];
  const headerRef = useRef<HTMLElement>(null);

  const href = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".nav-bar", { y: -20, autoAlpha: 0, duration: 0.7 }).from(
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

  // light = transparent nav over the dark hero (white text)
  const light = !scrolled;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-white/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container className="nav-bar flex h-14 items-center justify-between gap-4">
        <span className="nav-item">
          <Logo locale={locale} inverted={light} />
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
                  active
                    ? light
                      ? "text-white"
                      : "text-accent"
                    : light
                      ? "text-white/85 hover:text-white"
                      : "text-navy/80 hover:text-accent"
                }`}
              >
                {link.label}
                <span
                  className={`nav-underline absolute -bottom-0.5 left-0 h-px w-full origin-left ${
                    light ? "bg-white" : "bg-accent"
                  } ${active ? "scale-x-100" : "scale-x-0"}`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <span className="nav-item">
            <LanguageSwitcher locale={locale} light={light} />
          </span>
          <span className="nav-item">
            <Button href={href("/contato")} size="sm">
              {t.cta}
            </Button>
          </span>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher locale={locale} light={light} />
          <button
            type="button"
            aria-label={t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 ${
              light ? "border-white/30 text-white" : "border-line text-navy"
            }`}
          >
            <span className="sr-only">Menu</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M2 5H18M2 10H18M2 15H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <div className="border-t border-line bg-white/95 backdrop-blur-xl lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {t.links.map((link) => (
              <Link
                key={link.href}
                href={href(link.href)}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-[15px] font-medium text-navy hover:bg-surface"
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
