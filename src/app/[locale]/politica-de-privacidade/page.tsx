import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { isLocale } from "@/i18n/config";
import { content } from "./content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = isLocale(locale) ? content[locale] : content.pt;
  return t.meta;
}

export default async function PoliticaDePrivacidade({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = content[locale];

  return (
    <>
      <PageHeader title={t.title} />
      <section className="py-24 md:py-28">
        <Container>
          <div className="mx-auto max-w-[680px] text-[16px] leading-relaxed text-text">
            {t.paragraphs.map((p, i) => (
              <p key={i} className={i > 0 ? "mt-6" : undefined}>
                {p}
              </p>
            ))}
            <p className="mt-6 italic text-muted">{t.note}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
