import { siteConfig } from '@/config/site';
import type { FaqItem } from '@/lib/faq-data';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildPersonSchema() {
  return {
    '@type': 'Person',
    '@id': `${siteConfig.url}/#author`,
    name: siteConfig.author.name,
    url: siteConfig.author.url,
    sameAs: [...siteConfig.sameAs],
  };
}

export function buildSoftwareAppSchema(pagePath = '') {
  const fullUrl = pagePath ? `${siteConfig.url}${pagePath}` : siteConfig.url;

  return {
    '@type': 'WebApplication',
    '@id': `${fullUrl}#app`,
    name: siteConfig.name,
    url: fullUrl,
    operatingSystem: 'Cross-platform (Web, Node.js, Docker, Linux, macOS, Windows)',
    applicationCategory: 'DeveloperApplication',
    browserRequirements: 'Requires JavaScript. Modern Chromium, Firefox, or Safari.',
    description: siteConfig.description,
    license: 'https://opensource.org/licenses/MIT',
    isAccessibleForFree: true,
    author: {
      '@id': `${siteConfig.url}/#author`,
    },
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
    },
    featureList: [
      'Dual Execution Engines (Native Raw TCP Sockets & Browser Edge fetch)',
      '1-second Real-Time Streaming Telemetry (RPS, Latency, Egress)',
      'Smart cURL Auto-Import with URL/Query Sanitization',
      'Multi-Step Request Chaining with JSONPath variable injection',
      'Automated SLO Quality Gates and Root-Cause Diagnostics',
      'Logarithmic Binned Latency Histograms (p50 to p99.9)',
      'Zero-Database Architecture with local-only persistence',
    ],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: `${siteConfig.url}${entry.path === '/' ? '' : entry.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: readonly FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildGraphSchema(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
