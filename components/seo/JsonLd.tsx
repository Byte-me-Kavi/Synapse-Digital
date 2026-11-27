/**
 * Server-rendered JSON-LD. Rendered as a plain <script> so the structured data
 * is part of the initial HTML (no client-side injection).
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
