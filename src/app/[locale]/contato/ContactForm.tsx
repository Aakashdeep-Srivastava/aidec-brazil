"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";

const fieldClass =
  "w-full rounded-[10px] border border-line bg-white px-4 py-3 text-[16px] text-navy placeholder:text-muted/70";
const labelClass = "block text-[14px] font-semibold text-navy mb-1.5";

const copy = {
  pt: {
    sentTitle: "Recebemos sua solicitação.",
    sentBody:
      "Nossa equipe vai entrar em contato em breve para agendar sua demonstração.",
    fields: {
      nome: "Nome completo *",
      email: "E-mail profissional *",
      telefone: "Telefone / WhatsApp *",
      especialidade: "Especialidade",
      clinica: "Nome da clínica",
      convenios: "Convênio(s) que mais utiliza",
      volume: "Quantos pedidos de exame por mês, aproximadamente?",
      mensagem: "Mensagem (opcional)",
    },
    submit: "Agendar demonstração",
    consentPre:
      "Seus dados serão usados apenas para entrar em contato sobre a demonstração. Não compartilhamos com terceiros. Veja nossa",
    consentLink: "Política de Privacidade",
  },
  en: {
    sentTitle: "We've received your request.",
    sentBody: "Our team will reach out shortly to schedule your demo.",
    fields: {
      nome: "Full name *",
      email: "Work email *",
      telefone: "Phone / WhatsApp *",
      especialidade: "Specialty",
      clinica: "Clinic name",
      convenios: "Health plan(s) you use most",
      volume: "Roughly how many exam requests per month?",
      mensagem: "Message (optional)",
    },
    submit: "Book a demo",
    consentPre:
      "Your data will only be used to reach out about the demo. We never share it with third parties. See our",
    consentLink: "Privacy Policy",
  },
} as const satisfies Record<Locale, unknown>;

export function ContactForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const t = copy[locale];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-line bg-periwinkle-light p-8 text-center">
        <h2 className="text-[20px] font-bold text-navy">{t.sentTitle}</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-text">{t.sentBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label className={labelClass} htmlFor="nome">
          {t.fields.nome}
        </label>
        <input
          id="nome"
          name="nome"
          required
          autoComplete="name"
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="email">
          {t.fields.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="telefone">
          {t.fields.telefone}
        </label>
        <input
          id="telefone"
          name="telefone"
          type="tel"
          required
          autoComplete="tel"
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="especialidade">
          {t.fields.especialidade}
        </label>
        <input id="especialidade" name="especialidade" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="clinica">
          {t.fields.clinica}
        </label>
        <input id="clinica" name="clinica" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="convenios">
          {t.fields.convenios}
        </label>
        <input id="convenios" name="convenios" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="volume">
          {t.fields.volume}
        </label>
        <input id="volume" name="volume" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="mensagem">
          {t.fields.mensagem}
        </label>
        <textarea id="mensagem" name="mensagem" rows={4} className={fieldClass} />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-accent px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-accent-hover"
      >
        {t.submit}
      </button>

      <p className="text-[13px] leading-relaxed text-muted">
        {t.consentPre}{" "}
        <Link
          href={`/${locale}/politica-de-privacidade`}
          className="text-accent underline-offset-2 hover:underline"
        >
          {t.consentLink}
        </Link>
        .
      </p>
    </form>
  );
}
