import { notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { IconTile } from "@/components/ui/IconTile";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { HeroVisual } from "@/components/HeroVisual";
import { homeContent } from "./home.content";
import { isLocale } from "@/i18n/config";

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
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0D1B2A 0%, #14294A 60%, #1565FF 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full opacity-40 blur-[110px]"
          style={{ background: "radial-gradient(circle, #4C8DFF 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -right-20 h-[460px] w-[460px] rounded-full opacity-30 blur-[120px]"
          style={{ background: "radial-gradient(circle, #CFE0FF 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <Container className="relative py-20 md:py-28 grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Reveal>
              <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="max-w-[620px] text-[38px] md:text-[54px] font-extrabold leading-[1.04] tracking-[-1.5px] text-white">
                {t.hero.title}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-white/75">
                {t.hero.body}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-col sm:flex-row gap-4">
                <Button href={href("/contato")}>{t.hero.ctaPrimary}</Button>
                <Button
                  href={href("/como-funciona")}
                  variant="secondary"
                  className="bg-white/5 border-white/25 text-white hover:border-white"
                >
                  {t.hero.ctaSecondary}
                </Button>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <p className="mt-8 text-[13px] font-medium text-white/55">{t.hero.badges}</p>
            </Reveal>
          </div>

          <Reveal delay={200} className="hidden lg:block">
            <HeroVisual locale={locale} />
          </Reveal>
        </Container>
      </section>

      {/* Problem */}
      <section className="py-24 md:py-28">
        <Container>
          <Reveal>
            <div className="max-w-[680px]">
              <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px]">
                {t.problem.title}
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-text">{t.problem.body}</p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {t.problem.cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 100}>
                <Card className="h-full">
                  <h3 className="text-[20px] font-bold">{c.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{c.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Features (security & compliance, icon grid) */}
      <section className="py-24 md:py-28 bg-surface">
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

          <div className="mt-14 grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <Card className="h-full text-left">
                  <IconTile icon={item.icon} tint={item.tint} />
                  <h3 className="mt-4 text-[17px] font-bold">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.body}</p>
                </Card>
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
      <section className="py-24 md:py-28">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-[680px] text-center">
              <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px]">
                {t.how.title}
              </h2>
              <p className="mt-5 text-[18px] leading-relaxed text-muted">{t.how.body}</p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            {t.how.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 90} className="relative">
                {i < t.how.steps.length - 1 && (
                  <span className="absolute left-6 top-6 hidden h-px w-full bg-line md:block" />
                )}
                <div className="relative flex flex-col items-start gap-4">
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-[15px] font-bold text-white shadow-[0_10px_20px_-10px_rgba(21,101,255,0.6)]">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-bold">{s.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-12 rounded-2xl bg-periwinkle-light border border-periwinkle p-7">
              <p className="text-[15px] leading-relaxed text-navy">{t.how.note}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Numbers — dark stat band */}
      <section className="relative overflow-hidden py-24 md:py-28 bg-navy">
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-20 blur-[130px]"
          style={{ background: "radial-gradient(circle, #1565FF 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <Container className="relative text-center flex flex-col items-center">
          <Reveal>
            <Eyebrow>{locale === "pt" ? "RESULTADOS" : "RESULTS"}</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="max-w-[560px] text-[28px] md:text-[34px] font-extrabold leading-[1.2] text-white">
              {t.numbers.title}
            </h2>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-10 text-[64px] md:text-[92px] font-black leading-none tracking-[-2px] text-white">
              {t.numbers.stats[0].value}
            </div>
            <p className="mt-3 max-w-[420px] text-[15px] leading-relaxed text-white/60">
              {t.numbers.stats[0].label}
            </p>
          </Reveal>

          <div className="mt-14 grid w-full max-w-[720px] grid-cols-1 gap-8 sm:grid-cols-3">
            {t.numbers.stats.slice(1).map((s, i) => (
              <Reveal key={s.label} delay={220 + i * 80}>
                <div className="border-t border-white/10 pt-6">
                  <div className="text-[26px] font-extrabold text-white">{s.value}</div>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/55">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 text-[13px] text-white/55">{t.numbers.footnote}</p>
        </Container>
      </section>

      {/* Testimonial placeholder */}
      <section className="py-24 md:py-28">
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
      <section className="py-24 md:py-28 bg-surface">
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
      <section className="py-24 md:py-28">
        <Container className="text-center flex flex-col items-center">
          <Reveal>
            <span className="relative h-10 w-10 overflow-hidden rounded-[10px] ring-1 ring-black/5">
              <Image src="/logo-mark.png" alt="" fill sizes="40px" className="object-cover" />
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

      {/* Promise — italic quote band */}
      <section className="py-20 md:py-24 bg-periwinkle-light">
        <Container>
          <Reveal>
            <p className="mx-auto max-w-[820px] text-center text-[22px] md:text-[28px] font-medium italic leading-[1.4] text-navy">
              {t.conviction.body}
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
