import { ImageResponse } from "next/og";
import { toLocale } from "@/lib/seo";

export const alt = "AIDEC — Autorização de exames com IA pelo WhatsApp";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COPY = {
  pt: {
    headline: "Autorização de exames com IA, pelo WhatsApp.",
    chips: "Conformidade LGPD · Padrão TISS",
  },
  en: {
    headline: "AI-powered exam authorization, over WhatsApp.",
    chips: "LGPD compliant · TISS standard",
  },
} as const;

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = COPY[toLocale(locale)];

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "radial-gradient(1000px 500px at 78% -8%, #1565FF 0%, transparent 60%), #0D1B2A",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#1565FF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "30px",
              fontWeight: 800,
            }}
          >
            A
          </div>
          <div style={{ fontSize: "34px", fontWeight: 800, letterSpacing: "2px" }}>
            AIDEC
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: "70px",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-2px",
            maxWidth: "900px",
          }}
        >
          {t.headline}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{ width: "44px", height: "6px", borderRadius: "3px", background: "#F5B301" }}
          />
          <div style={{ fontSize: "28px", color: "#C9D4E5", fontWeight: 500 }}>
            {t.chips}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
