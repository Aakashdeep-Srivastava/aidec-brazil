import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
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
    path: "/para-clinicas",
    title: t.meta.title,
    description: t.meta.description,
  });
}

export default async function ParaClinicas({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = content[locale];
  const href = (path: string) => `/${locale}${path}`;

  return (
    <>
      <PageHeader title={t.header.title} subtitle={t.header.subtitle} />

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px] max-w-[680px]">
            {t.panelTitle}
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {t.panelFeatures.map((f) => (
              <Panel key={f.title} className="h-full">
                <h3 className="text-[18px] font-bold">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {f.body}
                </p>
              </Panel>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 bg-surface">
        <Container>
          <h2 className="text-[26px] md:text-[30px] font-extrabold leading-[1.2] tracking-[-0.3px]">
            {t.benefitsTitle}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {t.clinicBenefits.map((b) => (
              <Panel key={b} className="h-full">
                <div className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  <span className="text-[15px] leading-relaxed text-text">{b}</span>
                </div>
              </Panel>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <Button href={href("/contato")}>{t.cta}</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
