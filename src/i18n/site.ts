import type { Locale } from "./config";

export const nav = {
  pt: {
    links: [
      { href: "/", label: "Início" },
      { href: "/para-medicos", label: "Para Médicos" },
      { href: "/para-clinicas", label: "Para Clínicas" },
      { href: "/como-funciona", label: "Como Funciona" },
      { href: "/seguranca", label: "Segurança" },
      { href: "/sobre", label: "Sobre" },
    ],
    cta: "Agendar demonstração",
    openMenu: "Abrir menu",
  },
  en: {
    links: [
      { href: "/", label: "Home" },
      { href: "/para-medicos", label: "For Doctors" },
      { href: "/para-clinicas", label: "For Clinics" },
      { href: "/como-funciona", label: "How It Works" },
      { href: "/seguranca", label: "Security" },
      { href: "/sobre", label: "About" },
    ],
    cta: "Book a demo",
    openMenu: "Open menu",
  },
} as const satisfies Record<Locale, unknown>;

export const footer = {
  pt: {
    tagline:
      "Autorização de exames com inteligência artificial, direto pelo WhatsApp.",
    product: {
      title: "Produto",
      links: [
        { href: "/para-medicos", label: "Para Médicos" },
        { href: "/para-clinicas", label: "Para Clínicas" },
        { href: "/como-funciona", label: "Como Funciona" },
        { href: "/seguranca", label: "Segurança" },
      ],
    },
    company: {
      title: "Empresa",
      links: [
        { href: "/sobre", label: "Sobre" },
        { href: "/contato", label: "Contato" },
        { href: "/contato", label: "Trabalhe conosco" },
      ],
    },
    legal: {
      title: "Legal",
      links: [
        { href: "/politica-de-privacidade", label: "Política de Privacidade" },
        { href: "/termos-de-uso", label: "Termos de Uso" },
        { href: "/seguranca", label: "LGPD" },
      ],
    },
    copyright: (year: number) =>
      `© ${year} BIOSKIN LTDA · CNPJ [XX.XXX.XXX/XXXX-XX] · Goiânia, GO · Todos os direitos reservados.`,
    compliance: "Em conformidade com a LGPD · Padrão TISS/ANS",
  },
  en: {
    tagline: "AI-powered exam authorization, right through WhatsApp.",
    product: {
      title: "Product",
      links: [
        { href: "/para-medicos", label: "For Doctors" },
        { href: "/para-clinicas", label: "For Clinics" },
        { href: "/como-funciona", label: "How It Works" },
        { href: "/seguranca", label: "Security" },
      ],
    },
    company: {
      title: "Company",
      links: [
        { href: "/sobre", label: "About" },
        { href: "/contato", label: "Contact" },
        { href: "/contato", label: "Careers" },
      ],
    },
    legal: {
      title: "Legal",
      links: [
        { href: "/politica-de-privacidade", label: "Privacy Policy" },
        { href: "/termos-de-uso", label: "Terms of Use" },
        { href: "/seguranca", label: "LGPD Compliance" },
      ],
    },
    copyright: (year: number) =>
      `© ${year} BIOSKIN LTDA · CNPJ [XX.XXX.XXX/XXXX-XX] · Goiânia, Brazil · All rights reserved.`,
    compliance: "LGPD compliant · Brazilian TISS/ANS standard",
  },
} as const satisfies Record<Locale, unknown>;
