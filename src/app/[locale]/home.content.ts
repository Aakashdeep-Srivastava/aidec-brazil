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
    apart: {
      eyebrow: "O QUE NOS DIFERENCIA",
      title: "Não é só ler o pedido. É o processo inteiro, ponta a ponta.",
      body: "A maioria das ferramentas para na extração do texto. A AIDEC conduz da mensagem no WhatsApp até a autorização registrada no convênio.",
      cards: [
        {
          title: "Nativo no WhatsApp",
          body: "O paciente manda uma foto do pedido no canal que já usa. Sem app, sem portal, sem treinamento — para ele e para a sua equipe.",
        },
        {
          title: "Ponta a ponta com o convênio",
          body: "Não paramos no OCR: a guia é enviada ao portal no padrão TISS e o protocolo é acompanhado até a decisão final.",
        },
        {
          title: "IA com humano no circuito",
          body: "Cada exame é associado ao código TUSS correto. Casos de baixa confiança vão para revisão humana — precisão sem automação cega.",
        },
      ],
      metricsTitle: "E a eficiência que isso gera",
    },
    features: {
      eyebrow: "SEGURANÇA E CONFORMIDADE",
      titleLead: "Dado de paciente exige",
      titleAccent: "mais do que promessa.",
      body: "Cada decisão da plataforma começa pela proteção do dado do paciente. É por aí que a gente parte.",
      items: [
        { icon: "lock", tint: "mint", title: "Criptografia", body: "em trânsito e em repouso" },
        { icon: "clipboard", tint: "navy", title: "Registro de auditoria", body: "cada ação fica rastreada" },
        { icon: "eye", tint: "amber", title: "Acesso por perfil", body: "cada pessoa vê só o que precisa" },
        { icon: "key", tint: "success", title: "Credenciais protegidas", body: "guardadas em cofre, nunca expostas" },
        { icon: "shield", tint: "mint", title: "Arquitetura alinhada à LGPD", body: "desenhada para a lei brasileira" },
        { icon: "trash", tint: "navy", title: "Exclusão de dados", body: "os dados do paciente são apagados após a autorização, com comprovação" },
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
    faq: {
      eyebrow: "PERGUNTAS FREQUENTES",
      title: "Perguntas frequentes",
      body: "Tudo o que você precisa saber sobre rodar a autorização de exames pelo WhatsApp.",
      items: [
        {
          q: "O que é a AIDEC?",
          a: "Uma plataforma que automatiza a autorização prévia de exames: o paciente envia o pedido pelo WhatsApp, nossa IA lê e organiza a solicitação e a envia ao convênio no padrão TISS.",
        },
        {
          q: "O paciente precisa baixar algum aplicativo?",
          a: "Não. Tudo acontece pelo WhatsApp, o canal que o paciente já usa todo dia — sem app novo, sem cadastro complicado.",
        },
        {
          q: "Como a IA lê o pedido de exame?",
          a: "Ela identifica o paciente, valida a elegibilidade no convênio e extrai cada exame solicitado, já associando o código TUSS correspondente.",
        },
        {
          q: "E se a IA tiver dúvida sobre a leitura?",
          a: "O caso é encaminhado para revisão humana antes de qualquer envio. A IA trabalha para a clínica — ela nunca decide sozinha no lugar do médico.",
        },
        {
          q: "A autorização é garantida?",
          a: "Não — nenhum sistema garante a aprovação pelo convênio, a decisão é sempre da operadora. O que garantimos é que o pedido chegue correto, completo e no prazo.",
        },
        {
          q: "A AIDEC é compatível com a LGPD?",
          a: "Sim. A arquitetura foi desenhada em torno da LGPD, e os dados do paciente são excluídos assim que a autorização é concluída, com a própria exclusão registrada em auditoria.",
        },
        {
          q: "Quanto tempo leva para processar um pedido?",
          a: "A meta validada durante o piloto é de cerca de 2 minutos por pedido, no lugar dos 15 minutos de um processo manual.",
        },
        {
          q: "Com quais convênios a AIDEC já funciona?",
          a: "A plataforma está em piloto com um grupo de médicos credenciados ao [IPASGO], em Goiás, construída a partir da rotina real de quem enfrenta o portal do convênio todos os dias.",
        },
      ],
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
    apart: {
      eyebrow: "WHAT SETS US APART",
      title: "Not just reading the request — the whole job, end to end.",
      body: "Most tools stop at pulling out the text. AIDEC carries it from a WhatsApp message all the way to an authorization logged with the insurer.",
      cards: [
        {
          title: "WhatsApp-native",
          body: "The patient sends a photo on the channel they already use. No app, no portal, no training — for them or your team.",
        },
        {
          title: "End-to-end with the insurer",
          body: "We don't stop at OCR: the form is submitted to the portal in the TISS standard and the protocol is tracked to the final decision.",
        },
        {
          title: "AI with a human in the loop",
          body: "Every exam is matched to the right TUSS code. Low-confidence cases go to human review — accuracy without blind automation.",
        },
      ],
      metricsTitle: "And the efficiency it creates",
    },
    features: {
      eyebrow: "SECURITY & COMPLIANCE",
      titleLead: "Patient data deserves",
      titleAccent: "more than a promise.",
      body: "Every decision in the platform starts by protecting the patient's data. That's where we begin.",
      items: [
        { icon: "lock", tint: "mint", title: "Encryption", body: "in transit and at rest" },
        { icon: "clipboard", tint: "navy", title: "Audit logging", body: "every action is tracked" },
        { icon: "eye", tint: "amber", title: "Role-based access", body: "each person sees only what they need" },
        { icon: "key", tint: "success", title: "Protected credentials", body: "stored in a vault, never exposed" },
        { icon: "shield", tint: "mint", title: "LGPD-aligned architecture", body: "designed for Brazilian data protection law" },
        { icon: "trash", tint: "navy", title: "Data deletion", body: "patient data is erased after authorization, with proof of deletion" },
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
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Frequently asked questions",
      body: "Everything you need to know about running exam authorization over WhatsApp.",
      items: [
        {
          q: "What is AIDEC?",
          a: "A platform that automates exam pre-authorization: the patient sends the request over WhatsApp, our AI reads and organizes it, and submits it to the health plan following the TISS standard.",
        },
        {
          q: "Does the patient need to download an app?",
          a: "No. Everything happens over WhatsApp, the channel the patient already uses every day — no new app, no complicated sign-up.",
        },
        {
          q: "How does the AI read the exam request?",
          a: "It identifies the patient, validates eligibility with the health plan, and extracts each requested exam, already matched to the corresponding TUSS billing code.",
        },
        {
          q: "What if the AI isn't confident about the reading?",
          a: "The case is routed to human review before anything is submitted. The AI works for the clinic — it never decides on the doctor's behalf.",
        },
        {
          q: "Is the authorization guaranteed?",
          a: "No — no system can guarantee a health plan will approve it, that decision always rests with the insurer. What we guarantee is that the request arrives correct, complete, and on time.",
        },
        {
          q: "Is AIDEC LGPD compliant?",
          a: "Yes. The architecture was designed around LGPD, and patient data is deleted as soon as authorization is complete, with the deletion itself logged for audit.",
        },
        {
          q: "How long does it take to process a request?",
          a: "The target validated during the pilot is around 2 minutes per request, down from 15 minutes for a manual process.",
        },
        {
          q: "Which health plans does AIDEC already work with?",
          a: "The platform is in pilot with a group of doctors credentialed with [IPASGO], in Goiás, Brazil, built around the real daily routine of people dealing with the insurer's portal.",
        },
      ],
    },
  },
} as const satisfies Record<Locale, unknown>;

export type HomeContent = (typeof homeContent)[Locale];
