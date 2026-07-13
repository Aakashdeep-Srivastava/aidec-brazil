import type { Locale } from "@/i18n/config";

export const content = {
  pt: {
    meta: {
      title: "Termos de Uso — AIDEC",
      description: "Termos de uso da plataforma AIDEC.",
    },
    title: "Termos de Uso",
    paragraphs: [
      "O uso da plataforma AIDEC por médicos, clínicas e pacientes está sujeito aos termos descritos nesta página.",
    ],
    note: "[Texto completo dos Termos de Uso a ser confirmado pela AIDEC antes da publicação.]",
  },
  en: {
    meta: {
      title: "Terms of Use — AIDEC",
      description: "Terms of use for the AIDEC platform.",
    },
    title: "Terms of Use",
    paragraphs: [
      "Use of the AIDEC platform by doctors, clinics, and patients is subject to the terms described on this page.",
    ],
    note: "[Full Terms of Use text pending confirmation by AIDEC prior to publication.]",
  },
} as const satisfies Record<Locale, unknown>;
