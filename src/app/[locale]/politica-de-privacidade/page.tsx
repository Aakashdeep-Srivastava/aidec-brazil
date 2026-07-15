import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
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
    path: "/politica-de-privacidade",
    title: t.meta.title,
    description: t.meta.description,
  });
}

export default async function PoliticaDePrivacidade({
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
      <PageHeader title={t.title} />
      <section className="py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-[720px]">
            <p className="text-[13px] font-medium text-muted">{t.updatedLabel}</p>
            <p className="mt-4 text-[17px] leading-relaxed text-text">{t.intro}</p>

            <div className="mt-10 flex flex-col gap-8">
              {t.sections.map((s) => (
                <div key={s.heading}>
                  <h2 className="text-[19px] font-bold">{s.heading}</h2>
                  {s.body.map((p, i) => (
                    <p key={i} className="mt-3 text-[15px] leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Security lives under the privacy/legal area */}
            <div className="mt-10 rounded-2xl border border-periwinkle bg-periwinkle-light p-6">
              <p className="text-[15px] leading-relaxed text-navy">{t.security.text}</p>
              <div className="mt-4">
                <Button href={href("/seguranca")} variant="secondary">
                  {t.security.cta}
                </Button>
              </div>
            </div>

            <p className="mt-10 rounded-2xl border border-line bg-surface p-5 text-[13px] italic leading-relaxed text-muted">
              {t.disclaimer}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
