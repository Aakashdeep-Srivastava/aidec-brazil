import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { StatBlock } from "@/components/ui/StatBlock";
import { Reveal } from "@/components/ui/Reveal";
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
            "linear-gradient(135deg, #0F2B26 0%, #1D4A41 70%, #138A63 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full opacity-40 blur-[110px]"
          style={{ background: "radial-gradient(circle, #2FBE8F 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -right-20 h-[460px] w-[460px] rounded-full opacity-30 blur-[120px]"
          style={{ background: "radial-gradient(circle, #CDE7DC 0%, transparent 70%)" }}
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

      {/* How it works */}
      <section className="py-24 md:py-28 bg-surface">
        <Container>
          <Reveal>
            <div className="max-w-[680px]">
              <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px]">
                {t.how.title}
              </h2>
              <p className="mt-5 text-[18px] leading-relaxed text-muted">{t.how.body}</p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {t.how.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="rounded-[1.75rem] bg-black/[0.02] p-1.5 ring-1 ring-black/5 h-full">
                  <div className="h-full rounded-[calc(1.75rem-0.375rem)] bg-white border border-line p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(36,40,65,0.28)]">
                    <span className="text-[13px] font-bold tracking-[1.5px] text-accent">
                      {locale === "pt" ? "PASSO" : "STEP"} {s.n}
                    </span>
                    <h3 className="mt-2 text-[20px] font-bold">{s.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-8 rounded-2xl bg-periwinkle-light border border-periwinkle p-7">
              <p className="text-[15px] leading-relaxed text-navy">{t.how.note}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Numbers */}
      <section className="py-24 md:py-28">
        <Container>
          <Reveal>
            <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px] max-w-[680px]">
              {t.numbers.title}
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {t.numbers.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <StatBlock value={s.value} label={s.label} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-[13px] text-muted">{t.numbers.footnote}</p>
        </Container>
      </section>

      {/* Security */}
      <section className="py-24 md:py-28 bg-surface">
        <Container>
          <Reveal>
            <div className="max-w-[680px]">
              <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px]">
                {t.security.title}
              </h2>
              <p className="mt-5 text-[18px] leading-relaxed text-muted">{t.security.body}</p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.security.cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 70}>
                <Card className="h-full">
                  <h3 className="text-[17px] font-bold">{c.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{c.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <Button href={href("/seguranca")} variant="secondary">
              {t.security.cta}
            </Button>
          </div>
        </Container>
      </section>

      {/* Conviction */}
      <section className="relative overflow-hidden py-24 md:py-28 bg-navy">
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: "radial-gradient(circle, #138A63 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <Container className="relative text-center flex flex-col items-center">
          <Reveal>
            <h2 className="max-w-[680px] text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px] text-white">
              {t.conviction.title}
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-5 max-w-[620px] text-[17px] leading-relaxed text-white/70">
              {t.conviction.body}
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8">
              <Button href={href("/contato")}>{t.conviction.cta}</Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Social proof */}
      <section className="py-24 md:py-28">
        <Container>
          <Reveal>
            <div className="max-w-[680px] mx-auto text-center">
              <h2 className="text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px]">
                {t.social.title}
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-text">{t.social.body}</p>
              <p className="mt-4 text-[14px] italic text-muted">{t.social.footnote}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-28 bg-surface">
        <Container className="text-center flex flex-col items-center">
          <Reveal>
            <h2 className="max-w-[620px] text-[32px] md:text-[40px] font-extrabold leading-[1.15] tracking-[-0.5px]">
              {t.final.title}
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-text">
              {t.final.body}
            </p>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8">
              <Button href={href("/contato")}>{t.final.cta}</Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
