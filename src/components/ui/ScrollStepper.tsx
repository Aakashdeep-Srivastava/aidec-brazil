"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Card } from "./Card";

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
        return (
          <div key={s.n} className="step-item relative flex gap-5 pb-6 last:pb-0">
            {i < steps.length - 1 && (
              <span
                className={`absolute left-[23px] top-12 h-[calc(100%-3rem)] w-0.5 transition-colors duration-700 ${
                  lineOn ? "bg-accent" : "bg-line"
                }`}
                aria-hidden="true"
              />
            )}
            <span
              className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-[15px] font-bold transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                on
                  ? "border-accent bg-accent text-white shadow-[0_10px_22px_-8px_rgba(21,101,255,0.6)]"
                  : "border-line bg-white text-muted"
              }`}
            >
              {s.n}
            </span>
            <div
              className={`flex-1 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                on ? "opacity-100 translate-y-0" : "translate-y-1 opacity-55"
              }`}
            >
              <Card className={on ? "border-accent/30" : ""}>
                <h3 className="text-[18px] font-bold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
              </Card>
            </div>
          </div>
        );
      })}
    </div>
  );
}
