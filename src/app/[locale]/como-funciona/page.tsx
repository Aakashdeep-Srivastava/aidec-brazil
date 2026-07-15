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
    path: "/como-funciona",
    title: t.meta.title,
    description: t.meta.description,
  });
}

export default async function ComoFunciona({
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
          <div className="mx-auto max-w-[760px] flex flex-col gap-10">
            {t.stages.map((s, i) => (
              <div key={s.n} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-[16px] font-bold text-white">
                    {s.n}
                  </span>
                  {i < t.stages.length - 1 && (
                    <span className="mt-2 w-px flex-1 bg-line" />
                  )}
                </div>
                <div className="pb-2">
                  <h2 className="text-[20px] font-bold">{s.title}</h2>
                  <p className="mt-2 text-[16px] leading-relaxed text-text">
                    {s.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <Button href={href("/contato")}>{t.cta}</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
