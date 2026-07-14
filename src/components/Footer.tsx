import Link from "next/link";
import { Logo } from "./Logo";
import { Container } from "./ui/Container";
import { Newsletter } from "./ui/Newsletter";
import { footer } from "@/i18n/site";
import type { Locale } from "@/i18n/config";

export function Footer({ locale }: { locale: Locale }) {
  const t = footer[locale];
  const year = new Date().getFullYear();
  const href = (path: string) => `/${locale}${path}`;

  return (
    <footer className="bg-navy text-white">
      <Container className="pt-16 md:pt-24">
        <Newsletter locale={locale} />
      </Container>
      <Container className="py-16 md:py-24">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Logo inverted locale={locale} />
            <p className="mt-4 max-w-[240px] text-[14px] leading-relaxed text-white/65">
              {t.tagline}
            </p>
          </div>

          <FooterColumn title={t.product.title} links={t.product.links} hrefFor={href} />
          <FooterColumn title={t.company.title} links={t.company.links} hrefFor={href} />
          <FooterColumn title={t.legal.title} links={t.legal.links} hrefFor={href} />
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 text-[13px] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>{t.copyright(year)}</p>
          <p className="font-medium text-white/70">{t.compliance}</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  hrefFor,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
  hrefFor: (path: string) => string;
}) {
  return (
    <div>
      <h3 className="text-[13px] font-bold uppercase tracking-[1px] text-white/55">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-3">
        {links.map((link, i) => (
          <li key={`${link.href}-${i}`}>
            <Link
              href={hrefFor(link.href)}
              className="text-[14px] text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
