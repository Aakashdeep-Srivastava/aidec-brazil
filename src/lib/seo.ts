import type { Metadata } from "next";
import { isLocale, type Locale } from "@/i18n/config";

/**
 * Single source of truth for the production origin.
 *
 * The domain is finalized with the deal — until then set NEXT_PUBLIC_SITE_URL
 * in the environment (Vercel project settings / .env.local) and everything
 * below (canonicals, hreflang, sitemap, robots, OG URLs) follows automatically.
 * The fallback is a placeholder, not a decision.
 */
const RAW_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aidec.com.br";
export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };
const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en" };

/** Coerce a possibly-invalid route param down to a known locale. */
export function toLocale(value: string): Locale {
  return isLocale(value) ? value : "pt";
}

/** Absolute URL for a locale + locale-agnostic path ("/" for home, "/seguranca", ...). */
export function absoluteUrl(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path;
  return `${SITE_URL}/${locale}${clean}`;
}

/**
 * Per-page Metadata: title, description, self-referencing canonical, the full
 * pt/en + x-default hreflang set, and Open Graph / Twitter cards.
 *
 * Open Graph / Twitter images are intentionally omitted here — the branded
 * `opengraph-image.tsx` route convention supplies them and Next.js merges the
 * generated image into every page's OG/Twitter tags.
 */
export function pageMetadata(params: {
  locale: Locale;
  path: string;
  title: string;
  description?: string;
}): Metadata {
  const { locale, path, title, description } = params;
  const clean = path === "/" ? "" : path;
  const url = absoluteUrl(locale, path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": `${SITE_URL}/pt${clean}`,
        en: `${SITE_URL}/en${clean}`,
        "x-default": `${SITE_URL}/pt${clean}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "AIDEC",
      locale: OG_LOCALE[locale],
      url,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/* ------------------------------------------------------------------ */
/*  JSON-LD structured data                                            */
/* ------------------------------------------------------------------ */

type Json = Record<string, unknown>;

const ORG_DESCRIPTION: Record<Locale, string> = {
  pt: "A AIDEC automatiza a autorização prévia de exames pelo WhatsApp, no padrão TISS e em conformidade com a LGPD.",
  en: "AIDEC automates insurance pre-authorization for medical exams over WhatsApp, following Brazil's TISS standard and the LGPD.",
};

export function organizationSchema(locale: Locale): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AIDEC",
    legalName: "BIOSKIN LTDA",
    url: absoluteUrl(locale, "/"),
    logo: `${SITE_URL}/icon-512.png`,
    description: ORG_DESCRIPTION[locale],
    areaServed: { "@type": "Country", name: "Brazil" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Goiânia",
      addressRegion: "GO",
      addressCountry: "BR",
    },
  };
}

export function websiteSchema(locale: Locale): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AIDEC",
    url: absoluteUrl(locale, "/"),
    inLanguage: HTML_LANG[locale],
    publisher: { "@type": "Organization", name: "AIDEC" },
  };
}

export function faqSchema(items: ReadonlyArray<{ q: string; a: string }>): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
