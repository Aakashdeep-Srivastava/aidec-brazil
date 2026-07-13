import type { Locale } from "@/i18n/config";

export const content = {
  pt: {
    meta: {
      title: "Para Médicos — AIDEC",
      description:
        "Você pede o exame. A AIDEC resolve com o convênio. Menos portal, mais consultório.",
    },
    header: {
      title: "Menos portal. Mais consultório.",
      subtitle: "Você pede o exame. A AIDEC resolve com o convênio. Simples assim.",
    },
    todayTitle: "A rotina de hoje",
    todayBody:
      "Você (ou sua secretária) abre o portal, digita os dados do paciente, procura o código do exame, preenche a guia, envia, anota o protocolo — e depois volta lá para ver se saiu. Multiplique por 200 vezes no mês.",
    withTitle: "A rotina com a AIDEC",
    withBody:
      "O paciente manda o pedido no WhatsApp. Pronto. O resto acontece sozinho, e você só é chamado se algo realmente precisar da sua atenção.",
    benefits: [
      {
        title: "Sua equipe volta a atender gente",
        body: "As horas que iam para digitação voltam para a recepção, para o paciente, para o consultório.",
      },
      {
        title: "Prescrição digital, sem letra ilegível",
        body: "Você lança o pedido de exame direto no sistema e ele já sai no padrão do convênio — sem risco de leitura errada.",
      },
      {
        title: "Acompanhamento automático",
        body: 'Nada de "vou verificar e te aviso". O sistema acompanha o protocolo e avisa quando sai.',
      },
      {
        title: "Você aprova quando quiser",
        body: "Qualquer pedido pode passar pela sua confirmação antes de ir para o convênio. O controle é seu.",
      },
      {
        title: "Sem instalar nada",
        body: "Funciona no WhatsApp que o paciente já tem e no navegador que você já usa.",
      },
    ],
    cta: "Quero para o meu consultório",
  },
  en: {
    meta: {
      title: "For Doctors — AIDEC",
      description:
        "You request the exam. AIDEC handles it with the insurer. Less portal, more practice.",
    },
    header: {
      title: "Less portal. More practice.",
      subtitle: "You request the exam. AIDEC handles it with the insurer. That simple.",
    },
    todayTitle: "The routine today",
    todayBody:
      "You (or your assistant) open the insurer's portal, type in the patient's details, look up the exam code, fill out the authorization form, submit it, jot down the protocol number — then come back later to check if it went through. Multiply that by 200 times a month.",
    withTitle: "The routine with AIDEC",
    withBody:
      "The patient sends the request over WhatsApp. Done. The rest happens on its own, and you're only pulled in if something genuinely needs your attention.",
    benefits: [
      {
        title: "Your team goes back to seeing people",
        body: "The hours that went into data entry go back to the front desk, the patient, the practice.",
      },
      {
        title: "Digital prescriptions, no illegible handwriting",
        body: "You enter the exam request straight into the system, and it comes out already formatted to the insurer's standard — no risk of misreading.",
      },
      {
        title: "Automatic follow-up",
        body: "No more \"I'll check and let you know.\" The system tracks the protocol and notifies you the moment it's resolved.",
      },
      {
        title: "You approve whenever you want",
        body: "Any request can route through your confirmation before it goes to the insurer. You stay in control.",
      },
      {
        title: "Nothing to install",
        body: "Runs on the WhatsApp your patient already has and the browser you already use.",
      },
    ],
    cta: "I want this for my practice",
  },
} as const satisfies Record<Locale, unknown>;
