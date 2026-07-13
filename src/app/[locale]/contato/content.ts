import type { Locale } from "@/i18n/config";

export const content = {
  pt: {
    meta: {
      title: "Contato / Agendar demonstração — AIDEC",
      description:
        "Agende 30 minutos e veja a autorização de exames acontecendo do início ao fim, com casos da sua especialidade.",
    },
    header: {
      title: "Veja funcionando com um caso seu.",
      subtitle:
        "Agende 30 minutos. Mostramos a autorização acontecendo do início ao fim — e respondemos qualquer dúvida sobre segurança, convênio e implantação.",
    },
    details: {
      email: { label: "E-mail", value: "[contato@aidec.com.br]" },
      whatsapp: { label: "WhatsApp", value: "[+55 62 XXXX-XXXX]" },
      address: { label: "Endereço", value: "Goiânia, GO" },
    },
  },
  en: {
    meta: {
      title: "Contact / Book a Demo — AIDEC",
      description:
        "Book 30 minutes and watch exam authorization happen from start to finish, with cases from your own specialty.",
    },
    header: {
      title: "See it work with a case of your own.",
      subtitle:
        "Book 30 minutes. We'll show authorization happening from start to finish — and answer any question about security, insurers, or rollout.",
    },
    details: {
      email: { label: "Email", value: "[contato@aidec.com.br]" },
      whatsapp: { label: "WhatsApp", value: "[+55 62 XXXX-XXXX]" },
      address: { label: "Address", value: "Goiânia, Brazil" },
    },
  },
} as const satisfies Record<Locale, unknown>;
