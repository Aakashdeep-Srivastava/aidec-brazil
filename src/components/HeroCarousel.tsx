"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Slide = { src: string; alt: string };

const slides: Record<"pt" | "en", Slide[]> = {
  pt: [
    {
      src: "/hero/hero-elephant.webp",
      alt: "Elefante robótico azul e dourado da AIDEC sobre uma mesa de consultório, ao lado de prancheta e estetoscópio.",
    },
    {
      src: "/hero/hero-doctor-tablet.webp",
      alt: "Médica usando um tablet, com os ícones do fluxo de autorização — WhatsApp, documento, segurança, guia e confirmação — ao lado.",
    },
    {
      src: "/hero/hero-doctor-phone.webp",
      alt: "Médico usando o WhatsApp no celular, com os ícones do fluxo de autorização de exames flutuando ao lado.",
    },
    {
      src: "/hero/hero-clinical.webp",
      alt: "Mesa de consultório com prancheta e ícones do fluxo digital de autorização em um ambiente clínico claro.",
    },
  ],
  en: [
    {
      src: "/hero/hero-elephant.webp",
      alt: "AIDEC's blue and gold robotic elephant on a clinic desk, next to a clipboard and stethoscope.",
    },
    {
      src: "/hero/hero-doctor-tablet.webp",
      alt: "Doctor using a tablet, with the authorization-flow icons — WhatsApp, document, security, form, and approval — beside her.",
    },
    {
      src: "/hero/hero-doctor-phone.webp",
      alt: "Doctor using WhatsApp on a phone, with the exam-authorization flow icons floating beside him.",
    },
    {
      src: "/hero/hero-clinical.webp",
      alt: "A clinic desk with a clipboard and digital authorization-flow icons in a bright clinical setting.",
    },
  ],
};

const INTERVAL = 4500;

export function HeroCarousel({ locale }: { locale: "pt" | "en" }) {
  const items = slides[locale];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((i: number) => setIndex((i + items.length) % items.length), [items.length]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    timer.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, INTERVAL);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [items.length, paused]);

  const label = locale === "pt" ? "Galeria de imagens" : "Image gallery";
  const dotLabel = (i: number) =>
    locale === "pt" ? `Ir para a imagem ${i + 1}` : `Go to image ${i + 1}`;

  return (
    <div
      className="relative mx-auto w-full max-w-[560px]"
      role="group"
      aria-roledescription={locale === "pt" ? "carrossel" : "carousel"}
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -inset-8 rounded-full opacity-40 blur-[90px]"
        style={{ background: "radial-gradient(circle, #4C8DFF 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      {/* Framed viewport */}
      <div className="relative rounded-[1.75rem] bg-white/10 p-1.5 ring-1 ring-white/15 backdrop-blur-sm shadow-[0_40px_80px_-30px_rgba(9,14,30,0.65)]">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-navy">
          {items.map((slide, i) => (
            <Image
              key={slide.src}
              src={slide.src}
              alt={i === index ? slide.alt : ""}
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 90vw, 560px"
              className={`object-cover transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          {/* Bottom scrim for dot legibility */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={dotLabel(i)}
            aria-current={i === index}
            className="flex h-6 w-6 cursor-pointer items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                i === index ? "h-2 w-6 bg-white" : "h-2 w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
