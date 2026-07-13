import type { Locale } from "@/i18n/config";

export const content = {
  pt: {
    meta: {
      title: "Para Clínicas — AIDEC",
      description:
        "Uma central para toda a operação de autorizações. Vários médicos, centenas de pedidos, um único painel.",
    },
    header: {
      title: "Uma central para toda a operação de autorizações.",
      subtitle: "Vários médicos, centenas de pedidos, um único painel.",
    },
    panelTitle: "O painel administrativo",
    panelFeatures: [
      {
        title: "Visão em tempo real",
        body: "Quantos pedidos entraram, quantos foram autorizados, quanto tempo levou, o que está pendente. Tudo em uma tela.",
      },
      {
        title: "Fila de exceções",
        body: "Os poucos casos que precisam de olhar humano aparecem separados, com responsável e status. Nada se perde.",
      },
      {
        title: "Histórico e auditoria",
        body: "Cada pedido, cada protocolo, cada ação — registrado e pesquisável.",
      },
      {
        title: "Gestão de médicos",
        body: "Cadastre profissionais, configure regras por especialidade, controle acessos.",
      },
    ],
    benefitsTitle: "Benefícios para a clínica",
    clinicBenefits: [
      "Reduz a carga do faturamento e da recepção",
      "Menos glosa por erro de preenchimento",
      "Padroniza o processo entre todos os médicos",
      "Escala sem contratar mais gente para digitar",
    ],
    cta: "Falar com a equipe",
  },
  en: {
    meta: {
      title: "For Clinics — AIDEC",
      description:
        "One command center for your entire authorization operation. Multiple doctors, hundreds of requests, a single dashboard.",
    },
    header: {
      title: "One command center for your entire authorization operation.",
      subtitle: "Multiple doctors, hundreds of requests, a single dashboard.",
    },
    panelTitle: "The admin dashboard",
    panelFeatures: [
      {
        title: "Real-time visibility",
        body: "How many requests came in, how many were authorized, how long it took, what's still pending. All on one screen.",
      },
      {
        title: "Exception queue",
        body: "The few cases that need a human look show up separately, with an owner and a status. Nothing falls through the cracks.",
      },
      {
        title: "History and audit trail",
        body: "Every request, every protocol number, every action — logged and searchable.",
      },
      {
        title: "Doctor management",
        body: "Register providers, set rules by specialty, and control access levels.",
      },
    ],
    benefitsTitle: "Benefits for the clinic",
    clinicBenefits: [
      "Lightens the load on billing and front-desk staff",
      "Fewer denied claims from data-entry mistakes",
      "Standardizes the process across every doctor",
      "Scales without hiring more people just to type",
    ],
    cta: "Talk to our team",
  },
} as const satisfies Record<Locale, unknown>;
