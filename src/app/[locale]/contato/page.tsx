import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { isLocale } from "@/i18n/config";
import { ContactForm } from "./ContactForm";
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
    path: "/contato",
    title: t.meta.title,
    description: t.meta.description,
  });
}

export default async function Contato({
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
          <div className="mx-auto max-w-[640px]">
            <ContactForm locale={locale} />

            <div className="mt-14 grid gap-8 border-t border-line pt-10 sm:grid-cols-3 text-center sm:text-left">
              <div>
                <span className="block text-[13px] font-bold uppercase tracking-[1px] text-muted">
                  {t.details.email.label}
                </span>
                <p className="mt-2 text-[15px] text-text">{t.details.email.value}</p>
              </div>
              <div>
                <span className="block text-[13px] font-bold uppercase tracking-[1px] text-muted">
                  {t.details.whatsapp.label}
                </span>
                <p className="mt-2 text-[15px] text-text">{t.details.whatsapp.value}</p>
              </div>
              <div>
                <span className="block text-[13px] font-bold uppercase tracking-[1px] text-muted">
                  {t.details.address.label}
                </span>
                <p className="mt-2 text-[15px] text-text">{t.details.address.value}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
