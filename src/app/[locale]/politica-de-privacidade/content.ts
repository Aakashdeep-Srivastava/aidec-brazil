import type { Locale } from "@/i18n/config";

export const content = {
  pt: {
    meta: {
      title: "Política de Privacidade — AIDEC",
      description:
        "Como a AIDEC trata dados pessoais e de saúde, em conformidade com a LGPD.",
    },
    title: "Política de Privacidade",
    updatedLabel: "Última atualização: [DATA]",
    intro:
      "Esta Política explica como a AIDEC coleta, usa, compartilha e protege dados pessoais — incluindo dados de saúde — no processo de autorização prévia de exames, em conformidade com a Lei Geral de Proteção de Dados (LGPD).",
    sections: [
      {
        heading: "1. Quem somos (controladora)",
        body: [
          "A AIDEC é operada pela BIOSKIN LTDA (CNPJ [XX.XXX.XXX/XXXX-XX]), sediada em Goiânia, Goiás. A AIDEC atua como controladora dos dados; nosso parceiro de tecnologia atua estritamente como operador, seguindo instruções documentadas.",
        ],
      },
      {
        heading: "2. Dados que coletamos",
        body: [
          "Dados do pedido de exame enviados pelo paciente (imagem ou texto do pedido, exames solicitados);",
          "Dados de identificação e de elegibilidade no convênio necessários à autorização;",
          "Dados de contato do médico/clínica e informações de uso da plataforma.",
        ],
      },
      {
        heading: "3. Como usamos os dados",
        body: [
          "Utilizamos os dados exclusivamente para identificar o paciente, validar a elegibilidade, extrair os exames com o código TUSS, enviar a guia ao convênio no padrão TISS e acompanhar o status até a resposta final.",
        ],
      },
      {
        heading: "4. Base legal (LGPD)",
        body: [
          "O tratamento fundamenta-se nas hipóteses aplicáveis da LGPD, incluindo a tutela da saúde por profissionais e serviços de saúde, o cumprimento de obrigação legal/regulatória e, quando cabível, o consentimento do titular.",
        ],
      },
      {
        heading: "5. Compartilhamento",
        body: [
          "Os dados são compartilhados com a operadora do convênio para fins de autorização. Não vendemos dados pessoais nem os utilizamos para publicidade.",
        ],
      },
      {
        heading: "6. Retenção e exclusão",
        body: [
          "Os dados do paciente coletados no processo são excluídos assim que a autorização é concluída, e a própria exclusão fica registrada em auditoria. Registros mínimos podem ser mantidos quando exigidos por lei.",
        ],
      },
      {
        heading: "7. Direitos do titular",
        body: [
          "Nos termos da LGPD, o titular pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade, informação sobre compartilhamentos e revogação de consentimento, pelos canais indicados abaixo.",
        ],
      },
      {
        heading: "8. Alterações desta Política",
        body: [
          "Esta Política pode ser atualizada. Alterações relevantes serão comunicadas pelos canais da plataforma.",
        ],
      },
      {
        heading: "9. Contato / Encarregado (DPO)",
        body: [
          "Para exercer direitos ou tirar dúvidas sobre privacidade: [contato@aidec.com.br] · Encarregado de Dados: [nome/e-mail].",
        ],
      },
    ],
    security: {
      text: "Detalhamos as medidas técnicas de proteção — criptografia, auditoria, controle de acesso e mais — na nossa página de Segurança e LGPD.",
      cta: "Ver Segurança e LGPD",
    },
    disclaimer:
      "Este documento é um modelo preliminar e deve ser revisado por assessoria jurídica antes da publicação definitiva. Os campos entre colchetes precisam ser preenchidos pela AIDEC.",
  },
  en: {
    meta: {
      title: "Privacy Policy — AIDEC",
      description:
        "How AIDEC handles personal and health data, in compliance with LGPD (Brazil's General Data Protection Law).",
    },
    title: "Privacy Policy",
    updatedLabel: "Last updated: [DATE]",
    intro:
      "This Policy explains how AIDEC collects, uses, shares, and protects personal data — including health data — in the exam pre-authorization process, in compliance with LGPD (Brazil's General Data Protection Law).",
    sections: [
      {
        heading: "1. Who we are (controller)",
        body: [
          "AIDEC is operated by BIOSKIN LTDA (CNPJ [XX.XXX.XXX/XXXX-XX]), headquartered in Goiânia, Goiás, Brazil. AIDEC acts as data controller; our technology partner acts strictly as processor, following documented instructions.",
        ],
      },
      {
        heading: "2. Data we collect",
        body: [
          "Exam-request data sent by the patient (image or text of the request, requested exams);",
          "Identification and health-plan eligibility data needed for authorization;",
          "Doctor/clinic contact details and platform usage information.",
        ],
      },
      {
        heading: "3. How we use data",
        body: [
          "We use data solely to identify the patient, validate eligibility, extract the exams with their TUSS code, submit the request to the health plan under the TISS standard, and track status through to the final response.",
        ],
      },
      {
        heading: "4. Legal basis (LGPD)",
        body: [
          "Processing relies on the applicable LGPD legal bases, including the protection of health by health professionals and services, compliance with legal/regulatory obligations, and, where applicable, the data subject's consent.",
        ],
      },
      {
        heading: "5. Data sharing",
        body: [
          "Data is shared with the health plan (insurer) for authorization purposes. We do not sell personal data or use it for advertising.",
        ],
      },
      {
        heading: "6. Retention and deletion",
        body: [
          "Patient data collected in the process is deleted as soon as the authorization is completed, and the deletion itself is logged for audit. Minimal records may be retained where required by law.",
        ],
      },
      {
        heading: "7. Data subject rights",
        body: [
          "Under LGPD, the data subject may request confirmation of processing, access, correction, anonymization, portability, information about sharing, and withdrawal of consent, through the channels below.",
        ],
      },
      {
        heading: "8. Changes to this Policy",
        body: [
          "This Policy may be updated. Material changes will be communicated through the platform's channels.",
        ],
      },
      {
        heading: "9. Contact / Data Protection Officer (DPO)",
        body: [
          "To exercise rights or ask privacy questions: [contato@aidec.com.br] · Data Protection Officer: [name/email].",
        ],
      },
    ],
    security: {
      text: "We detail our technical safeguards — encryption, audit logging, access control, and more — on our Security & LGPD page.",
      cta: "See Security & LGPD",
    },
    disclaimer:
      "This document is a preliminary template and should be reviewed by legal counsel before final publication. Bracketed fields must be completed by AIDEC.",
  },
} as const satisfies Record<Locale, unknown>;
