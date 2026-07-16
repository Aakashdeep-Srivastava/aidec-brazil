"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { Badge } from "./badge";
import { Card, CardContent, CardHeader, CardTitle } from "./card";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Step = { n: string; title: string; body: string };

export function ScrollStepper({ steps }: { steps: readonly Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setActive(steps.length - 1);
        return;
      }
      const items = gsap.utils.toArray<HTMLElement>(".step-item", ref.current);
      items.forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 62%",
          onEnter: () => setActive((a) => Math.max(a, i)),
          onLeaveBack: () => setActive((a) => Math.min(a, i - 1)),
        });
      });
    },
    { scope: ref, dependencies: [steps.length] }
  );

  return (
    <div ref={ref} className="mx-auto max-w-[720px]">
      {steps.map((s, i) => {
        const on = active >= i;
        const lineOn = active > i;
        const isFirst = i === 0;
        const isLast = i === steps.length - 1;
        return (
          <div
            key={s.n}
            className="step-item relative flex items-stretch gap-5 pb-6 last:pb-0"
          >
            {/* connector rail — runs through the vertically-centered number nodes */}
            {steps.length > 1 && (
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute left-6 w-[3px] -translate-x-1/2 rounded-full transition-colors duration-700",
                  lineOn ? "bg-accent" : "bg-line",
                  isFirst
                    ? "top-1/2 bottom-0"
                    : isLast
                      ? "top-0 h-1/2"
                      : "inset-y-0"
                )}
              />
            )}

            {/* number — centered on the card, bold + highlighted when active */}
            <div className="relative z-10 flex shrink-0 items-center">
              <Badge
                className={cn(
                  "h-12 w-12 rounded-full text-[15px] font-extrabold tabular-nums tracking-tight transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                  on
                    ? "scale-105 border-transparent bg-gradient-to-br from-accent to-accent-hover text-white shadow-[0_12px_28px_-8px_rgba(21,101,255,0.65)] ring-4 ring-accent/20"
                    : "border-2 border-line bg-white text-muted"
                )}
              >
                {s.n}
              </Badge>
            </div>

            <div
              className={cn(
                "min-w-0 flex-1 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                on ? "opacity-100" : "opacity-60"
              )}
            >
              <Card
                className={cn(
                  "gap-2 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                  on
                    ? "border-accent/40 shadow-[0_18px_40px_-24px_rgba(21,101,255,0.35)]"
                    : "shadow-sm"
                )}
              >
                <CardHeader>
                  <CardTitle className="text-[18px] font-bold text-navy">
                    {s.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-[15px] leading-relaxed text-muted">
                    {s.body}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      })}
    </div>
  );
}
