export const siteConfig = {
  name: 'CannonBench',
  shortName: 'CannonBench',
  tagline: 'The Load Testing Workbench for High-Throughput APIs',
  description:
    'Open-source HTTP/1.1 and HTTP/2 stress testing workbench powered by Autocannon. Real-time streaming socket telemetry, percentile distributions, automated SLO quality gates, and zero database footprint.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://cannonbench.anuragshankarmaurya.in').replace(/\/+$/, ''),
  repoUrl: 'https://github.com/Anurag-Shankar-Maurya/CannonBench',
  issuesUrl: 'https://github.com/Anurag-Shankar-Maurya/CannonBench/issues',
  licenseUrl: 'https://github.com/Anurag-Shankar-Maurya/CannonBench/blob/main/LICENSE',
  author: {
    name: 'Anurag Shankar Maurya',
    url: 'https://github.com/Anurag-Shankar-Maurya',
    email: 'anuragshankarmaurya@gmail.com',
  },
  twitterHandle: '@cannonbench',
  sameAs: [
    'https://github.com/Anurag-Shankar-Maurya/CannonBench',
    'https://github.com/Anurag-Shankar-Maurya',
  ],
  keywords: [
    'load testing',
    'stress testing',
    'autocannon',
    'autocannon gui',
    'api benchmark',
    'http benchmarking',
    'p99 latency',
    'developer tools',
    'k6 alternative',
    'postman alternative',
    'jmeter alternative',
    'rest api load testing',
    'http stress testing tool',
    'real-time telemetry',
    'slo quality gates',
  ],
} as const;

export type SiteConfig = typeof siteConfig;
