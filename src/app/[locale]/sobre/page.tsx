import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { isLocale } from "@/i18n/config";
import { content } from "./content";
import { pageMetadata, toLocale } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = isLocale(locale) ? content[locale] : content.pt;
  return pageMetadata({
    locale: toLocale(locale),
    path: "/sobre",
    title: t.meta.title,
    description: t.meta.description,
  });
}

export default async function Sobre({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = content[locale];

  return (
    <>
      <PageHeader title={t.header.title} />

      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-[680px] flex flex-col gap-6 text-[17px] leading-relaxed text-text">
            {t.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-[680px] rounded-2xl bg-navy p-9 text-center">
            <span className="block text-[12px] font-bold uppercase tracking-[1.5px] text-white/50">
              {t.missionLabel}
            </span>
            <p className="mt-3 text-[24px] font-bold text-white">{t.missionBody}</p>
          </div>

          <p className="mx-auto mt-10 max-w-[680px] text-center text-[14px] italic text-muted">
            {t.placeholder}
          </p>

          <p className="mx-auto mt-10 max-w-[680px] text-center text-[13px] text-muted">
            {t.legal}
          </p>
        </Container>
      </section>
    </>
  );
}
