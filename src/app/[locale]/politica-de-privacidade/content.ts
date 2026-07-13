import type { Locale } from "@/i18n/config";

export const content = {
  pt: {
    meta: {
      title: "Política de Privacidade — AIDEC",
      description:
        "Como a AIDEC trata dados pessoais, em conformidade com a LGPD.",
    },
    title: "Política de Privacidade",
    paragraphs: [
      "A AIDEC trata dados pessoais, incluindo dados de saúde, em conformidade com a Lei Geral de Proteção de Dados (LGPD). Os dados do paciente coletados durante o processo de autorização são excluídos assim que a autorização é concluída.",
    ],
    note: "[Texto completo da Política de Privacidade a ser confirmado pela AIDEC antes da publicação.]",
  },
  en: {
    meta: {
      title: "Privacy Policy — AIDEC",
      description:
        "How AIDEC handles personal data, in compliance with LGPD (Brazil's General Data Protection Law).",
    },
    title: "Privacy Policy",
    paragraphs: [
      "AIDEC processes personal data, including health data, in compliance with LGPD (Lei Geral de Proteção de Dados — Brazil's General Data Protection Law). Patient data collected during the authorization process is deleted as soon as the authorization is completed.",
    ],
    note: "[Full Privacy Policy text pending confirmation by AIDEC prior to publication.]",
  },
} as const satisfies Record<Locale, unknown>;
