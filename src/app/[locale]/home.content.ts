import type { Locale } from "@/i18n/config";

export const homeContent = {
  pt: {
    hero: {
      eyebrow: "AUTORIZAÇÃO DE EXAMES COM IA",
      title: "Seus exames autorizados. Sem a papelada.",
      body: "A AIDEC automatiza a autorização prévia de exames direto pelo WhatsApp. O paciente envia o pedido, nossa IA conduz todo o processo junto ao convênio — e você recebe a guia autorizada sem tirar o foco do consultório.",
      ctaPrimary: "Agendar demonstração",
      ctaSecondary: "Ver como funciona",
      badges: "Em conformidade com a LGPD · Padrão TISS · Dados excluídos após a autorização",
    },
    problem: {
      title: "Autorizar exames consome horas que deveriam ser suas.",
      body: "Hoje, cada pedido de exame significa entrar no portal do convênio, digitar os dados, preencher a guia, aguardar e ainda acompanhar o retorno — um processo manual repetido centenas de vezes por mês.",
      cards: [
        {
          title: "Tempo perdido",
          body: "De 12 a 18 minutos para preencher uma única guia. Com cerca de 200 pedidos por mês, são dezenas de horas da sua equipe consumidas em digitação.",
        },
        {
          title: "Erro custa caro",
          body: "Um dado errado na guia vira glosa. E cada glosa é receita que não entra — além do retrabalho para contestar.",
        },
        {
          title: "O paciente espera",
          body: "Enquanto a papelada anda, o paciente fica sem resposta. A sensação de descaso não é culpa sua — é do processo.",
        },
      ],
    },
    how: {
      title: "Do WhatsApp à autorização. Automático.",
      body: "Quatro etapas. A maior parte acontece sem ninguém precisar digitar nada.",
      steps: [
        {
          n: "01",
          title: "O paciente envia",
          body: "O paciente manda a foto do pedido de exame pelo WhatsApp. Sem aplicativo para baixar, sem cadastro complicado — é o canal que ele já usa todo dia.",
        },
        {
          n: "02",
          title: "A IA lê e organiza",
          body: "Nossa inteligência artificial identifica o paciente, valida a elegibilidade no convênio e extrai cada exame solicitado — já com o código TUSS correspondente.",
        },
        {
          n: "03",
          title: "Enviamos ao convênio",
          body: "O sistema acessa o portal do convênio e envia a guia de autorização automaticamente, no padrão TISS. O número do protocolo fica registrado.",
        },
        {
          n: "04",
          title: "Todo mundo é avisado",
          body: "Acompanhamos o status até a resposta final. Assim que sai a autorização, paciente e médico são notificados na hora.",
        },
      ],
      note: "Você continua no comando. Sempre que houver dúvida ou baixa confiança na leitura, o pedido é encaminhado para revisão humana antes do envio. A IA trabalha para a clínica — ela nunca decide sozinha no lugar do médico.",
    },
    numbers: {
      title: "O que muda na prática",
      stats: [
        { value: "~2 min", label: "para processar um pedido, no lugar de 15 (meta)" },
        { value: "24/7", label: "o paciente envia a qualquer hora, inclusive fora do expediente" },
        { value: "~200", label: "pedidos por médico/mês tratados automaticamente" },
        { value: "Menos glosas", label: "menos erro de digitação, menos receita perdida" },
      ],
      footnote: "Indicadores de meta, validados durante o piloto.",
    },
    security: {
      title: "Dado de paciente exige mais do que promessa.",
      body: "Segurança e conformidade não são um item da lista — são a base de tudo que construímos.",
      cards: [
        { title: "Criptografia", body: "em trânsito e em repouso" },
        { title: "Registro de auditoria", body: "cada ação fica rastreada" },
        { title: "Acesso por perfil", body: "cada pessoa vê só o que precisa" },
        { title: "Credenciais protegidas", body: "guardadas em cofre, nunca expostas" },
        { title: "Arquitetura alinhada à LGPD", body: "desenhada para a lei brasileira" },
        { title: "Exclusão de dados", body: "os dados do paciente são apagados após a autorização, com comprovação" },
      ],
      cta: "Ver segurança e LGPD",
    },
    conviction: {
      title: "A AIDEC cuida da burocracia. Você cuida do paciente.",
      body: "Nenhum médico escolheu a medicina para preencher formulário. Construímos essa plataforma para devolver ao consultório o tempo que o convênio tomou.",
      cta: "Quero conhecer",
    },
    social: {
      title: "Feito com médicos, para médicos",
      body: "A plataforma está sendo implantada com um grupo de médicos credenciados ao [IPASGO], em Goiás — construída a partir da rotina real de quem enfrenta o portal do convênio todos os dias.",
      footnote: "Espaço reservado para depoimentos após o piloto.",
    },
    final: {
      title: "Vamos tirar a papelada do seu caminho?",
      body: "Agende uma demonstração e veja a autorização acontecendo em tempo real, com casos da sua própria especialidade.",
      cta: "Agendar demonstração",
    },
  },
  en: {
    hero: {
      eyebrow: "AI-POWERED EXAM AUTHORIZATION",
      title: "Your exams authorized. No more paperwork.",
      body: "AIDEC automates insurance pre-authorization for medical exams right over WhatsApp. The patient sends the request, our AI handles the entire process with the health plan — and you get the authorized form without losing focus on the practice.",
      ctaPrimary: "Book a demo",
      ctaSecondary: "See how it works",
      badges: "LGPD compliant · Brazilian TISS standard · Patient data deleted after authorization",
    },
    problem: {
      title: "Authorizing exams eats hours that should be yours.",
      body: "Today, every exam request means logging into the insurer's portal, typing in the data, filling out the authorization form, waiting, and still tracking the response — a manual process repeated hundreds of times a month.",
      cards: [
        {
          title: "Time lost",
          body: "12 to 18 minutes to fill out a single authorization form. At around 200 requests a month, that's dozens of hours of your team's time spent on data entry.",
        },
        {
          title: "Mistakes get expensive",
          body: "One wrong field on the form turns into a denied claim. Every denial is revenue that never comes in — plus the rework to appeal it.",
        },
        {
          title: "The patient waits",
          body: "While the paperwork moves, the patient hears nothing back. That feeling of being neglected isn't on you — it's on the process.",
        },
      ],
    },
    how: {
      title: "From WhatsApp to authorization. Automatically.",
      body: "Four steps. Most of it happens without anyone typing a thing.",
      steps: [
        {
          n: "01",
          title: "The patient sends it in",
          body: "The patient sends a photo of the exam request over WhatsApp. No app to download, no complicated sign-up — it's the channel they already use every day.",
        },
        {
          n: "02",
          title: "The AI reads and organizes it",
          body: "Our AI identifies the patient, validates eligibility with the health plan, and extracts each requested exam — already matched to the corresponding TUSS billing code.",
        },
        {
          n: "03",
          title: "We submit it to the insurer",
          body: "The system logs into the health plan's portal and submits the authorization request automatically, following the TISS standard. The protocol number is recorded.",
        },
        {
          n: "04",
          title: "Everyone gets notified",
          body: "We track the status through to the final response. As soon as the authorization comes through, both patient and doctor are notified instantly.",
        },
      ],
      note: "You stay in control. Whenever there's uncertainty or low confidence in the reading, the request is routed to human review before it's submitted. The AI works for the clinic — it never decides on the doctor's behalf.",
    },
    numbers: {
      title: "What actually changes",
      stats: [
        { value: "~2 min", label: "to process a request, down from 15 (target)" },
        { value: "24/7", label: "patients can send requests anytime, even after hours" },
        { value: "~200", label: "requests per doctor/month handled automatically" },
        { value: "Fewer denials", label: "less data-entry error, less lost revenue" },
      ],
      footnote: "Target indicators, validated during the pilot program.",
    },
    security: {
      title: "Patient data deserves more than a promise.",
      body: "Security and compliance aren't a checklist item here — they're the foundation everything else is built on.",
      cards: [
        { title: "Encryption", body: "in transit and at rest" },
        { title: "Audit logging", body: "every action is tracked" },
        { title: "Role-based access", body: "each person sees only what they need" },
        { title: "Protected credentials", body: "stored in a vault, never exposed" },
        { title: "LGPD-aligned architecture", body: "designed for Brazilian data protection law" },
        { title: "Data deletion", body: "patient data is erased after authorization, with proof of deletion" },
      ],
      cta: "See security & LGPD",
    },
    conviction: {
      title: "AIDEC handles the bureaucracy. You handle the patient.",
      body: "No doctor went into medicine to fill out forms. We built this platform to give the practice back the time the insurer took from it.",
      cta: "I want to see it",
    },
    social: {
      title: "Built with doctors, for doctors",
      body: "The platform is being rolled out with a group of doctors credentialed with [IPASGO], in Goiás, Brazil — built around the real daily routine of people dealing with the insurer's portal.",
      footnote: "Reserved for testimonials after the pilot.",
    },
    final: {
      title: "Ready to clear the paperwork out of your way?",
      body: "Book a demo and watch an authorization happen in real time, with cases from your own specialty.",
      cta: "Book a demo",
    },
  },
} as const satisfies Record<Locale, unknown>;

export type HomeContent = (typeof homeContent)[Locale];
