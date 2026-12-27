type JsonLdProps = {
  data: Record<string, unknown>;
};

/**
 * Structured data (schema.org) for search engines and AI crawlers, as a JSON-LD script. It must
 * only say what the page itself shows. Works in server and client components alike.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // `<` is escaped so no text of the data can close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export default JsonLd;
