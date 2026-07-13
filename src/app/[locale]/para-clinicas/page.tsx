import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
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

      <section className="py-24 md:py-28">
        <Container>
          <h2 className="text-[32px] md:text-[38px] font-extrabold leading-[1.15] max-w-[680px]">
            {t.panelTitle}
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {t.panelFeatures.map((f) => (
              <Card key={f.title}>
                <h3 className="text-[18px] font-bold">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {f.body}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 md:py-28 bg-surface">
        <Container>
          <h2 className="text-[26px] font-extrabold">{t.benefitsTitle}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.clinicBenefits.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 rounded-xl bg-white border border-line p-5"
              >
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <span className="text-[15px] leading-relaxed text-text">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex justify-center">
            <Button href={href("/contato")}>{t.cta}</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
