import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Panel } from "@/components/ui/panel";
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
    path: "/seguranca",
    title: t.meta.title,
    description: t.meta.description,
  });
}

export default async function Seguranca({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = content[locale];

  return (
    <>
      <PageHeader title={t.header.title} subtitle={t.header.subtitle} />

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px] max-w-[680px]">
            {t.commitmentsTitle}
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.commitments.map((c) => (
              <Panel key={c.title}>
                <h3 className="text-[17px] font-bold">{c.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">
                  {c.body}
                </p>
              </Panel>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-periwinkle-light border border-periwinkle p-7 max-w-[820px]">
            <p className="text-[15px] leading-relaxed text-navy">
              <strong>{t.note.label}</strong>
              {t.note.body}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
