import type { Locale } from "@/i18n/config";

export const content = {
  pt: {
    meta: {
      title: "Segurança e LGPD — AIDEC",
      description:
        "Dado de saúde é dado sensível. Construído para a lei brasileira, do primeiro dia.",
    },
    header: {
      title: "Construído para a lei brasileira.",
      subtitle: "Dado de saúde é dado sensível. Tratamos assim, do primeiro dia.",
    },
    commitmentsTitle: "Nossos compromissos",
    commitments: [
      {
        title: "Conformidade com a LGPD",
        body: "A arquitetura da plataforma foi desenhada em torno da Lei Geral de Proteção de Dados. A AIDEC atua como controladora dos dados; nosso parceiro de tecnologia atua estritamente como operador, seguindo instruções documentadas.",
      },
      {
        title: "Exclusão após a autorização",
        body: "Os dados do paciente são excluídos assim que a autorização é concluída — e a própria exclusão fica registrada em auditoria.",
      },
      {
        title: "Criptografia de ponta a ponta do processo",
        body: "Dados protegidos em trânsito e em repouso.",
      },
      {
        title: "Registro de auditoria imutável",
        body: "Cada acesso e cada ação ficam registrados de forma rastreável.",
      },
      {
        title: "Controle de acesso por perfil",
        body: "Paciente, médico, recepção e administração enxergam apenas o que lhes compete.",
      },
      {
        title: "Credenciais em cofre",
        body: "Os acessos aos portais dos convênios ficam protegidos e nunca são expostos em log.",
      },
      {
        title: "Auditoria de terceiros",
        body: "A arquitetura suporta auditorias externas de dados sob demanda.",
      },
      {
        title: "Padrão TISS",
        body: "Trabalhamos dentro do padrão da ANS para troca de informações em saúde suplementar.",
      },
    ],
    note: {
      label: "Nota:",
      body: " Nenhum sistema garante a aprovação da autorização pelo convênio — a decisão é sempre da operadora. O que garantimos é que o pedido chegue correto, completo e no prazo.",
    },
  },
  en: {
    meta: {
      title: "Security & LGPD — AIDEC",
      description:
        "Health data is sensitive data. Built for Brazilian law from day one.",
    },
    header: {
      title: "Built for Brazilian law.",
      subtitle: "Health data is sensitive data. We've treated it that way from day one.",
    },
    commitmentsTitle: "Our commitments",
    commitments: [
      {
        title: "LGPD compliance",
        body: "The platform's architecture was designed around Brazil's LGPD (General Data Protection Law). AIDEC acts as data controller; our technology partner acts strictly as processor, following documented instructions.",
      },
      {
        title: "Deletion after authorization",
        body: "Patient data is deleted as soon as authorization is complete — and the deletion itself is logged for audit.",
      },
      {
        title: "End-to-end encryption",
        body: "Data protected in transit and at rest throughout the process.",
      },
      {
        title: "Immutable audit logging",
        body: "Every access and every action is recorded and traceable.",
      },
      {
        title: "Role-based access control",
        body: "Patients, doctors, front desk, and administration each see only what's relevant to them.",
      },
      {
        title: "Vaulted credentials",
        body: "Access to health plan portals is protected and never exposed in logs.",
      },
      {
        title: "Third-party auditing",
        body: "The architecture supports external data audits on demand.",
      },
      {
        title: "TISS standard",
        body: "We operate within the ANS's (Brazil's National Health Agency) TISS standard for health information exchange.",
      },
    ],
    note: {
      label: "Note:",
      body: " No system can guarantee that a health plan will approve an authorization — that decision always rests with the insurer. What we guarantee is that the request arrives correct, complete, and on time.",
    },
  },
} as const satisfies Record<Locale, unknown>;
