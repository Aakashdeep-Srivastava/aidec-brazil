import type { Locale } from "@/i18n/config";

export const content = {
  pt: {
    meta: {
      title: "Sobre — AIDEC",
      description:
        "A AIDEC é uma empresa brasileira de tecnologia em saúde. Nossa missão é eliminar a burocracia entre o médico e o cuidado.",
    },
    header: { title: "Nascemos de um problema real do consultório." },
    paragraphs: [
      "A AIDEC é uma empresa brasileira de tecnologia em saúde, sediada em [Goiânia, Goiás]. Nascemos observando uma coisa simples e incômoda: médicos excelentes gastando horas do dia em portais de convênio, digitando o que uma máquina poderia digitar.",
      "Nosso trabalho é devolver esse tempo. Automatizamos a autorização prévia de exames com inteligência artificial, sem tirar do médico o controle e sem abrir mão da segurança que o dado do paciente exige.",
      "Acreditamos que tecnologia em saúde tem que ser discreta: ela funciona bem quando ninguém precisa pensar nela.",
    ],
    missionLabel: "Missão",
    missionBody: "Eliminar a burocracia entre o médico e o cuidado.",
    placeholder: "Espaço para: equipe, fundadores, história, credenciais.",
    legal: "BIOSKIN LTDA · CNPJ [XX.XXX.XXX/XXXX-XX] · [Endereço completo]",
  },
  en: {
    meta: {
      title: "About — AIDEC",
      description:
        "AIDEC is a Brazilian health-tech company. Our mission is to eliminate the bureaucracy standing between doctors and patient care.",
    },
    header: { title: "Born from a real problem inside the practice." },
    paragraphs: [
      "AIDEC is a Brazilian health-tech company, based in [Goiânia, Goiás]. We started by noticing something simple and uncomfortable: excellent doctors spending hours of their day in health-plan portals, typing in what a machine could type instead.",
      "Our job is to give that time back. We automate exam pre-authorization with artificial intelligence, without taking control away from the doctor and without compromising the security patient data demands.",
      "We believe health technology has to be quiet: it works well when nobody has to think about it.",
    ],
    missionLabel: "Mission",
    missionBody: "Eliminate the bureaucracy standing between doctors and patient care.",
    placeholder: "Reserved for: team, founders, history, credentials.",
    legal: "BIOSKIN LTDA · CNPJ [XX.XXX.XXX/XXXX-XX] · [Full address]",
  },
} as const satisfies Record<Locale, unknown>;
