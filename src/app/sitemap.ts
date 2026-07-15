import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { SITE_URL } from "@/lib/seo";

/** Every indexable route, locale-agnostic ("" is the home page). */
const ROUTES = [
  "",
  "/para-medicos",
  "/para-clinicas",
  "/como-funciona",
  "/seguranca",
  "/sobre",
  "/contato",
  "/politica-de-privacidade",
  "/termos-de-uso",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${route}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
      alternates: {
        languages: {
          "pt-BR": `${SITE_URL}/pt${route}`,
          en: `${SITE_URL}/en${route}`,
          "x-default": `${SITE_URL}/pt${route}`,
        },
      },
    })),
  );
}
