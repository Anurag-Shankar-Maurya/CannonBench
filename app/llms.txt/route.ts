import { siteConfig } from '@/config/site';

export async function GET() {
  const content = `# ${siteConfig.name}
> ${siteConfig.tagline}

## Summary
${siteConfig.description} It brings 100% terminal parity with \`npx autocannon\` while providing a real-time visual interface with zero-database footprint.

## Key URLs
- **Home & Overview:** ${siteConfig.url}
- **Interactive Workbench:** ${siteConfig.url}/app
- **Full Technical Specification (LLM Context):** ${siteConfig.url}/llms-full.txt
- **Sitemap:** ${siteConfig.url}/sitemap.xml
- **Source Code (MIT):** ${siteConfig.repoUrl}
- **Issues & Support:** ${siteConfig.issuesUrl}

## Privacy & Architecture Facts
- **Zero-Database Footprint:** Run history and presets are stored strictly in browser \`localStorage\`.
- **Dual Execution Engines:**
  - *Native Node.js Engine (\`native\`):* Raw TCP sockets via Autocannon and Server-Sent Events (\`/api/benchmark\`) sustaining 25–500+ concurrent connections.
  - *Browser Edge Engine (\`browser\`):* Pure client-side \`fetch()\` + Resource Timing API for zero-backend or static deployments.
- **No Credential Exfiltration:** Auth headers, payloads, and targets stay inside your local host or VPC perimeter.
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
