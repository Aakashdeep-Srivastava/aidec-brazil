import { Container } from "./Container";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #0D1B2A 0%, #14294A 60%, #1565FF 100%)",
      }}
    >
      <Container className="pt-28 pb-16 md:pt-36 md:pb-20 text-center flex flex-col items-center">
        {eyebrow && (
          <span className="block text-[12px] font-bold uppercase tracking-[1.5px] text-white/60 mb-4">
            {eyebrow}
          </span>
        )}
        <h1 className="max-w-[780px] text-[34px] md:text-[48px] font-extrabold leading-[1.1] tracking-[-1px] text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-[620px] text-[17px] md:text-[19px] leading-relaxed text-white/75">
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
