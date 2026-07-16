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
    path: "/para-medicos",
    title: t.meta.title,
    description: t.meta.description,
  });
}

export default async function ParaMedicos({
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
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-[26px] md:text-[30px] font-extrabold leading-[1.2] tracking-[-0.3px]">
                {t.todayTitle}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-text">{t.todayBody}</p>
            </div>
            <div>
              <h2 className="text-[26px] md:text-[30px] font-extrabold leading-[1.2] tracking-[-0.3px]">
                {t.withTitle}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-text">{t.withBody}</p>
            </div>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {t.benefits.map((b) => (
              <Panel key={b.title}>
                <h3 className="text-[18px] font-bold">{b.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {b.body}
                </p>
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
