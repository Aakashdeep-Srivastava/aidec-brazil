type JsonLdData = Record<string, unknown>;

/**
 * Renders one or more JSON-LD structured-data blocks. Safe to place in the
 * document body — search engines read `application/ld+json` from anywhere.
 */
export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  const blocks = Array.isArray(data) ? data : [data];
  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Structured data is developer-authored, not user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}
