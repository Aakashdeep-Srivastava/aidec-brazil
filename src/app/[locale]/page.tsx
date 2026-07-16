import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/panel";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { IconTile } from "@/components/ui/IconTile";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ScrollHighlightText } from "@/components/ui/ScrollHighlightText";
import { ScrollStepper } from "@/components/ui/ScrollStepper";
import { HeroCarousel } from "@/components/HeroCarousel";
import { JsonLd } from "@/components/JsonLd";
import { homeContent } from "./home.content";
import { isLocale } from "@/i18n/config";
import { faqSchema } from "@/lib/seo";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = homeContent[locale];
  const href = (path: string) => `/${locale}${path}`;

  return (
    <>
      <JsonLd data={faqSchema(t.faq.items)} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy">
        <HeroCarousel locale={locale} />
        <Container className="relative z-10 flex min-h-[82dvh] flex-col justify-center pt-32 pb-24 md:pt-40 md:pb-28">
          <div className="flex max-w-[640px] flex-col items-start text-left">
            <Reveal>
              <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="max-w-[560px] text-[30px] md:text-[44px] font-extrabold leading-[1.08] tracking-[-1px] text-white drop-shadow-[0_2px_20px_rgba(8,14,26,0.5)]">
                {t.hero.title}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-5 max-w-[480px] text-[15px] md:text-[16px] leading-relaxed text-white/80">
                {t.hero.body}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-col sm:flex-row gap-4">
                <Button href={href("/contato")}>{t.hero.ctaPrimary}</Button>
                <Button
                  href={href("/como-funciona")}
                  variant="secondary"
                  className="border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-white"
                >
                  {t.hero.ctaSecondary}
                </Button>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <p className="mt-8 text-[13px] font-medium text-white/65">{t.hero.badges}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Problem */}
      <section className="py-16 md:py-20">
        <Container>
          <Reveal>
            <div className="max-w-[680px]">
              <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px]">
                {t.problem.title}
              </h2>
              <ScrollHighlightText
                text={t.problem.body}
                className="mt-5 text-[17px] md:text-[19px] leading-relaxed text-text"
              />
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.problem.cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 100}>
                <Panel className="h-full">
                  <h3 className="text-[20px] font-bold">{c.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{c.body}</p>
                </Panel>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Features (security & compliance, icon grid) */}
      <section className="py-16 md:py-20 bg-surface">
        <Container className="text-center flex flex-col items-center">
          <Reveal>
            <Eyebrow>{t.features.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="max-w-[620px] text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px]">
              {t.features.titleLead}{" "}
              <span className="text-accent">{t.features.titleAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-muted">
              {t.features.body}
            </p>
          </Reveal>

          <div className="mt-10 grid w-full auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 70} className="h-full">
                <Panel className="h-full text-left">
                  <div className="flex h-full items-start justify-between gap-4">
                    <div>
                      <h3 className="text-[17px] font-bold">{item.title}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.body}</p>
                    </div>
                    <IconTile icon={item.icon} tint={item.tint} />
                  </div>
                </Panel>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-10">
              <Button href={href("/seguranca")} variant="secondary">
                {t.features.cta}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* How it works — numbered rail */}
      <section className="py-16 md:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-[680px] text-center">
              <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px]">
                {t.how.title}
              </h2>
              <ScrollHighlightText
                text={t.how.body}
                className="mt-5 text-[18px] md:text-[20px] leading-relaxed text-muted"
              />
            </div>
          </Reveal>

          <div className="mt-12">
            <ScrollStepper steps={t.how.steps} />
          </div>

          <Reveal delay={200}>
            <div className="mt-12 rounded-2xl bg-periwinkle-light border border-periwinkle p-7">
              <p className="text-[15px] leading-relaxed text-navy">{t.how.note}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* What sets us apart — differentiators + efficiency proof (light) */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-[0.06] blur-[130px]"
          style={{ background: "radial-gradient(circle, #1565FF 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <Container className="relative flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>{t.apart.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="max-w-[640px] text-[28px] md:text-[36px] font-extrabold leading-[1.2] tracking-[-0.5px]">
              {t.apart.title}
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 max-w-[600px] text-[17px] leading-relaxed text-muted">
              {t.apart.body}
            </p>
          </Reveal>

          <div className="mt-12 grid w-full max-w-[980px] gap-6 text-left md:grid-cols-3">
            {t.apart.cards.map((c, i) => (
              <Reveal key={c.title} delay={160 + i * 80} className="h-full">
                <Panel className="h-full">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-[15px] font-extrabold text-accent">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-[18px] font-bold">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.body}</p>
                </Panel>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="w-full">
            <div className="mx-auto mt-16 w-full max-w-[980px] text-left">
              <p className="text-[13px] font-bold uppercase tracking-[1.5px] text-muted">
                {t.apart.metricsTitle}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
                {t.numbers.stats.map((s, i) => (
                  <div key={s.label} className="border-t border-line pt-5">
                    <div
                      className={`text-[30px] font-extrabold leading-none ${
                        i === 0 ? "text-accent" : "text-navy"
                      }`}
                    >
                      {s.value}
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-[13px] text-muted">{t.numbers.footnote}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Testimonial placeholder */}
      <section className="py-16 md:py-20">
        <Container className="flex flex-col items-center">
          <Reveal>
            <Eyebrow>{locale === "pt" ? "DEPOIMENTOS" : "TESTIMONIALS"}</Eyebrow>
          </Reveal>
          <Reveal delay={80} className="w-full">
            <div className="mx-auto max-w-[680px] rounded-[1.75rem] bg-black/[0.02] p-1.5 ring-1 ring-black/5">
              <div className="rounded-[calc(1.75rem-0.375rem)] border border-line bg-white p-9 text-center shadow-[var(--shadow-md)]">
                <h2 className="text-[24px] font-extrabold leading-[1.2]">{t.social.title}</h2>
                <p className="mt-4 text-[16px] leading-relaxed text-text">{t.social.body}</p>
                <p className="mt-4 text-[13.5px] italic text-muted">{t.social.footnote}</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-surface">
        <Container className="flex flex-col items-center">
          <Reveal>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px] text-center">
              {t.faq.title}
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-4 max-w-[560px] text-center text-[16px] leading-relaxed text-muted">
              {t.faq.body}
            </p>
          </Reveal>

          <div className="mt-12 w-full">
            <FAQAccordion items={t.faq.items} />
          </div>
        </Container>
      </section>

      {/* Ready to transform — CTA band */}
      <section className="py-16 md:py-20">
        <Container className="text-center flex flex-col items-center">
          <Reveal>
            <span className="relative h-12 w-12">
              <Image src="/logo-mark.png" alt="" fill sizes="48px" className="object-contain" />
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 max-w-[620px] text-[30px] md:text-[36px] font-extrabold leading-[1.15] tracking-[-0.5px]">
              {t.conviction.title}
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-muted">
              {t.final.body}
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href={href("/contato")}>{t.final.cta}</Button>
              <Button href={href("/contato")} variant="secondary">
                {t.conviction.cta}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Promise — scroll-highlighted statement */}
      <section className="py-16 md:py-24 bg-periwinkle-light">
        <Container>
          <ScrollHighlightText
            text={t.conviction.body}
            className="mx-auto max-w-[860px] text-center text-[24px] md:text-[34px] font-bold leading-[1.35] tracking-[-0.5px] text-navy"
          />
        </Container>
      </section>
    </>
  );
}
