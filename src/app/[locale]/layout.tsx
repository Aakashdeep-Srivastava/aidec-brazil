import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { locales, isLocale } from "@/i18n/config";
import {
  SITE_URL,
  toLocale,
  pageMetadata,
  organizationSchema,
  websiteSchema,
} from "@/lib/seo";

const poppins = Poppins({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const metaByLocale = {
  pt: {
    title: "AIDEC — Autorização de exames com IA pelo WhatsApp",
    description:
      "Automatize a autorização prévia de exames pelo WhatsApp. A AIDEC cuida da guia com o convênio, no padrão TISS e em conformidade com a LGPD. Agende uma demonstração.",
  },
  en: {
    title: "AIDEC — AI-powered exam pre-authorization over WhatsApp",
    description:
      "Automate insurance pre-authorization for medical exams over WhatsApp. AIDEC handles the request with the health plan, following Brazil's TISS standard and LGPD compliance. Book a demo.",
  },
} as const;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0D1B2A",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const l = toLocale(locale);
  const meta = metaByLocale[l];
  return {
    metadataBase: new URL(SITE_URL),
    ...pageMetadata({ locale: l, path: "/", title: meta.title, description: meta.description }),
    manifest: "/manifest.webmanifest",
    appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "AIDEC" },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale === "pt" ? "pt-BR" : "en"}
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={[organizationSchema(locale), websiteSchema(locale)]} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-2.5 focus:text-[14px] focus:font-semibold focus:text-navy focus:shadow-[var(--shadow-lg)]"
        >
          {locale === "pt" ? "Pular para o conteúdo" : "Skip to content"}
        </a>
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar locale={locale} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
