import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { locales, isLocale } from "@/i18n/config";

const jakarta = Plus_Jakarta_Sans({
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
  themeColor: "#12302B",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const meta = isLocale(locale) ? metaByLocale[locale] : metaByLocale.pt;
  return {
    ...meta,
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
      className={`${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
