import type { Locale } from "@/i18n/config";

export const content = {
  pt: {
    meta: {
      title: "Como Funciona — AIDEC",
      description:
        "O caminho completo de um pedido de exame. Transparente do início ao fim — inclusive onde o humano entra.",
    },
    header: {
      title: "O caminho completo de um pedido de exame",
      subtitle: "Transparente do início ao fim — inclusive onde o humano entra.",
    },
    stages: [
      {
        n: "1",
        title: "Entrada pelo WhatsApp",
        body: "O paciente envia a foto ou o texto do pedido de exame. O sistema confirma quem é o paciente e se o convênio está ativo.",
      },
      {
        n: "2",
        title: "Leitura inteligente",
        body: "A IA lê o pedido, identifica cada exame solicitado e associa o código TUSS correto. Quando a leitura não é clara, o caso é marcado para revisão.",
      },
      {
        n: "3",
        title: "Validação (e o humano no circuito)",
        body: "O sistema confere se está tudo completo e coerente. Se houver qualquer inconsistência ou baixa confiança, o pedido vai para a fila de revisão — e só segue depois da confirmação de uma pessoa.",
      },
      {
        n: "4",
        title: "Envio ao convênio",
        body: "Com tudo validado, a guia é enviada ao portal do convênio no padrão TISS. O protocolo é capturado e registrado.",
      },
      {
        n: "5",
        title: "Acompanhamento",
        body: "O sistema consulta o status até a decisão final: autorizado, em auditoria ou negado. Sem ninguém precisar ficar atualizando a página.",
      },
      {
        n: "6",
        title: "Notificação e registro",
        body: "Paciente e médico recebem o retorno. Tudo fica registrado no painel — e os dados do paciente são excluídos após a autorização, conforme a LGPD.",
      },
    ],
    cta: "Ver na prática",
  },
  en: {
    meta: {
      title: "How It Works — AIDEC",
      description:
        "The full path of an exam request. Transparent from start to finish — including exactly where a human steps in.",
    },
    header: {
      title: "The full path of an exam request",
      subtitle: "Transparent from start to finish — including exactly where a human steps in.",
    },
    stages: [
      {
        n: "1",
        title: "Intake over WhatsApp",
        body: "The patient sends a photo or a text description of the exam request. The system confirms who the patient is and whether their health plan is active.",
      },
      {
        n: "2",
        title: "Intelligent reading",
        body: "The AI reads the request, identifies each exam being requested, and matches it to the correct TUSS billing code. When the reading isn't clear, the case is flagged for review.",
      },
      {
        n: "3",
        title: "Validation (with a human in the loop)",
        body: "The system checks that everything is complete and consistent. If there's any inconsistency or low confidence, the request goes into a review queue — and only proceeds after a person confirms it.",
      },
      {
        n: "4",
        title: "Submission to the insurer",
        body: "Once validated, the authorization request is submitted to the health plan's portal following the TISS standard. The protocol number is captured and logged.",
      },
      {
        n: "5",
        title: "Tracking",
        body: "The system checks the status through to the final decision: authorized, under audit, or denied — without anyone having to keep refreshing a page.",
      },
      {
        n: "6",
        title: "Notification and record-keeping",
        body: "Patient and doctor both receive the outcome. Everything is logged in the dashboard — and patient data is deleted after authorization, in line with LGPD.",
      },
    ],
    cta: "See it in action",
  },
} as const satisfies Record<Locale, unknown>;
