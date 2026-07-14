"use client";

import { useEffect, useState } from "react";

const copy = {
  pt: {
    contact: "Dra. Marina Alves",
    chatStatus: "online",
    attachment: "Pedido_exame.jpg",
    attachmentMeta: "Ressonância — joelho D",
    aiNote: "Lendo pedido e validando elegibilidade…",
    sent: "Guia enviada ao convênio ✅",
    time: "09:41",
    cardLabel: "GUIA TISS",
    cardNumber: "Protocolo Nº 00482193",
    cardStatus: "Autorizado",
    cardMeta: "TUSS 40901017 · Unimed",
  },
  en: {
    contact: "Dr. Marina Alves",
    chatStatus: "online",
    attachment: "Exam_request.jpg",
    attachmentMeta: "MRI — right knee",
    aiNote: "Reading request and checking eligibility…",
    sent: "Authorization sent to the insurer ✅",
    time: "9:41 AM",
    cardLabel: "AUTHORIZATION",
    cardNumber: "Protocol No. 00482193",
    cardStatus: "Approved",
    cardMeta: "TUSS 40901017 · Unimed",
  },
};

// 0 = idle, 1 = attachment sent, 2 = AI reading, 3 = confirmation reply, 4 = authorization card
const STEP_DURATIONS = [400, 1400, 1600, 1400, 2600];

export function HeroVisual({ locale }: { locale: "pt" | "en" }) {
  const t = copy[locale];
  const [step, setStep] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setStep(4);
      return;
    }
    let cancelled = false;
    let current = 0;

    function tick() {
      if (cancelled) return;
      setStep(current);
      const delay = STEP_DURATIONS[current];
      current = current === STEP_DURATIONS.length - 1 ? 0 : current + 1;
      window.setTimeout(tick, delay);
    }

    const id = window.setTimeout(tick, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[380px] select-none" aria-hidden="true">
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -inset-10 rounded-full opacity-50 blur-[80px]"
        style={{ background: "radial-gradient(circle, #4C8DFF 0%, transparent 70%)" }}
      />

      {/* Phone frame */}
      <div className="relative rotate-[-3deg] rounded-[2.25rem] bg-white/10 p-2 ring-1 ring-white/15 backdrop-blur-sm shadow-[0_40px_80px_-30px_rgba(15,17,35,0.6)]">
        <div className="rounded-[1.85rem] bg-[#0d1526] p-1.5">
          <div className="rounded-[1.6rem] bg-[#f5f7fa] overflow-hidden">
            {/* Chat header */}
            <div className="flex items-center gap-2.5 bg-navy px-4 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-[13px] font-bold text-white">
                MA
              </div>
              <div className="leading-tight">
                <div className="text-[12.5px] font-semibold text-white">{t.contact}</div>
                <div className="text-[10px] text-white/50">{t.chatStatus}</div>
              </div>
            </div>

            {/* Chat body */}
            <div className="flex min-h-[132px] flex-col justify-end space-y-2.5 px-3.5 py-4">
              <div
                className={`ml-auto max-w-[78%] rounded-2xl rounded-tr-sm bg-accent px-3 py-2.5 shadow-[0_8px_16px_-10px_rgba(21,101,255,0.6)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  step >= 1 ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"
                }`}
              >
                <div className="flex items-center gap-2 rounded-lg bg-white/15 px-2 py-1.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/20 text-[11px]">
                    📎
                  </span>
                  <div className="leading-tight">
                    <div className="text-[10.5px] font-semibold text-white">{t.attachment}</div>
                    <div className="text-[9px] text-white/70">{t.attachmentMeta}</div>
                  </div>
                </div>
              </div>

              <div
                className={`flex items-center gap-1.5 pl-1 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  step === 2 ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-2"
                }`}
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted/60" />
                <span
                  className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted/60"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted/60"
                  style={{ animationDelay: "300ms" }}
                />
                <span className="text-[9.5px] italic text-muted">{t.aiNote}</span>
              </div>

              <div
                className={`max-w-[82%] rounded-2xl rounded-tl-sm border border-line bg-white px-3 py-2 shadow-sm transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  step >= 3 ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"
                }`}
              >
                <p className="text-[10.5px] font-medium text-navy">{t.sent}</p>
                <span className="mt-1 block text-right text-[8.5px] text-muted">{t.time}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating authorization card */}
      <div
        className={`absolute -bottom-8 -right-6 w-[220px] rotate-[4deg] rounded-[1.5rem] bg-black/[0.04] p-1.5 ring-1 ring-black/5 shadow-[0_30px_60px_-24px_rgba(15,17,35,0.5)] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          step >= 4
            ? "opacity-100 translate-y-0 rotate-[4deg]"
            : "pointer-events-none opacity-0 translate-y-6 rotate-[10deg]"
        }`}
      >
        <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold tracking-[0.15em] text-accent">
              {t.cardLabel}
            </span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success-bg text-success">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2.5 6.5L4.7 8.7L9.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
          <p className="mt-2 text-[12px] font-bold text-navy leading-tight">{t.cardNumber}</p>
          <p className="mt-1 text-[10px] text-muted">{t.cardMeta}</p>
          <span className="mt-2 inline-block rounded-full bg-success-bg px-2 py-0.5 text-[9px] font-semibold text-success">
            {t.cardStatus}
          </span>
        </div>
      </div>
    </div>
  );
}
