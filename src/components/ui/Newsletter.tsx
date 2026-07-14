"use client";

import { FormEvent, useState } from "react";

const copy = {
  pt: {
    eyebrow: "NEWSLETTER",
    title: "Novidades da AIDEC direto no seu e-mail.",
    body: "Avisos de produto e conteúdo sobre automação de autorização de exames — só quando valer a pena.",
    placeholder: "seu@email.com",
    cta: "Inscrever",
    sent: "Inscrição confirmada. Obrigado!",
  },
  en: {
    eyebrow: "NEWSLETTER",
    title: "AIDEC updates, straight to your inbox.",
    body: "Product notices and content about exam-authorization automation — only when it's worth your time.",
    placeholder: "your@email.com",
    cta: "Subscribe",
    sent: "Subscribed. Thank you!",
  },
};

export function Newsletter({ locale }: { locale: "pt" | "en" }) {
  const t = copy[locale];
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="rounded-[1.75rem] bg-black/[0.03] p-1.5 ring-1 ring-white/10">
      <div className="flex flex-col items-start gap-5 rounded-[calc(1.75rem-0.375rem)] bg-gradient-to-br from-[#1F2937] to-[#0D1B2A] p-7 md:flex-row md:items-center md:justify-between md:p-9">
        <div className="max-w-[420px]">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
            {t.eyebrow}
          </span>
          <h3 className="mt-2 text-[19px] font-bold text-white">{t.title}</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-white/60">{t.body}</p>
        </div>

        {sent ? (
          <p className="text-[14px] font-semibold text-periwinkle-light">{t.sent}</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex w-full max-w-[380px] gap-2">
            <input
              type="email"
              required
              autoComplete="email"
              placeholder={t.placeholder}
              className="w-full rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-[16px] text-white placeholder:text-white/40 focus-visible:outline-white/40"
            />
            <button
              type="submit"
              className="shrink-0 cursor-pointer rounded-full bg-accent px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              {t.cta}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
