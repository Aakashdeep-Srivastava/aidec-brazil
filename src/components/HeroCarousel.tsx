"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const images = [
  "/hero/hero-elephant.webp",
  "/hero/hero-doctor-tablet.webp",
  "/hero/hero-doctor-phone.webp",
  "/hero/hero-clinical.webp",
];

const INTERVAL = 5000;

export function HeroCarousel({ locale }: { locale: "pt" | "en" }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((i: number) => setIndex((i + images.length) % images.length), []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;
    timer.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, INTERVAL);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused]);

  const dotLabel = (i: number) =>
    locale === "pt" ? `Ir para a imagem ${i + 1}` : `Go to image ${i + 1}`;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Slides */}
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover object-[center_22%] transition-opacity duration-[1400ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Left scrim (behind text) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(8,14,26,0.92) 0%, rgba(9,16,30,0.74) 42%, rgba(9,16,30,0.44) 70%, rgba(9,16,30,0.30) 100%)",
        }}
      />
      {/* Top scrim so the floating nav sits on a dark band and the subject's head is subdued */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[rgba(8,14,26,0.85)] to-transparent" />
      {/* Bottom scrim */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[rgba(8,14,26,0.6)] to-transparent" />

      {/* Dots */}
      <div className="pointer-events-auto absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 md:left-auto md:right-10 md:translate-x-0">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-label={dotLabel(i)}
            aria-current={i === index}
            className="flex h-6 w-6 cursor-pointer items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                i === index ? "h-2 w-7 bg-white" : "h-2 w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
