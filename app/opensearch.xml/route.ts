import { siteConfig } from '@/config/site';

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<OpenSearchDescription xmlns="http://a9.com/-/spec/opensearch/1.1/">
  <ShortName>${siteConfig.name}</ShortName>
  <Description>Benchmark any API URL or cURL command in ${siteConfig.name}</Description>
  <InputEncoding>UTF-8</InputEncoding>
  <OutputEncoding>UTF-8</OutputEncoding>
  <Url type="text/html" template="${siteConfig.url}/?q={searchTerms}" />
  <Url type="application/opensearchdescription+xml" rel="self" template="${siteConfig.url}/opensearch.xml" />
</OpenSearchDescription>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/opensearchdescription+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
