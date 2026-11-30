import React from 'react';

interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders Schema.org structured data as a JSON-LD script tag.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
