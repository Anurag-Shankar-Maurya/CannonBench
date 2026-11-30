import type { Metadata } from 'next';
import Link from 'next/link';
import CannonBenchApp from '@/components/CannonBenchApp';
import { JsonLd } from '@/components/seo/JsonLd';
import { siteConfig } from '@/config/site';
import { FAQ_DATA } from '@/lib/faq-data';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGraphSchema,
  buildPersonSchema,
  buildSoftwareAppSchema,
} from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Workbench — HTTP Load & Stress Testing Dashboard',
  description:
    'Interactive HTTP/1.1 & HTTP/2 load testing workbench with real-time streaming telemetry, percentile distributions, cURL auto-import, and SLO quality gates.',
  alternates: {
    canonical: '/app',
  },
  openGraph: {
    type: 'website',
    url: `${siteConfig.url}/app`,
    siteName: siteConfig.name,
    title: `Workbench — ${siteConfig.name} HTTP Load Testing Dashboard`,
    description:
      'Interactive HTTP/1.1 & HTTP/2 load testing workbench with real-time streaming telemetry, percentile distributions, cURL auto-import, and SLO quality gates.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Workbench — ${siteConfig.name} HTTP Load Testing Dashboard`,
    description:
      'Interactive HTTP/1.1 & HTTP/2 load testing workbench with real-time streaming telemetry, percentile distributions, and SLO quality gates.',
    creator: siteConfig.twitterHandle,
  },
};

export default function AppWorkbenchPage() {
  const jsonLd = buildGraphSchema([
    buildPersonSchema(),
    buildSoftwareAppSchema('/app'),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Workbench', path: '/app' },
    ]),
    buildFaqSchema(FAQ_DATA),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <CannonBenchApp />

      {/* SSR Reference, How-To, Breadcrumb & FAQ Section for AEO & Crawlers */}
      <section
        aria-label="Workbench Documentation and FAQ"
        className="border-t border-slate-200 bg-white text-slate-800 py-12 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2">
            <Link href="/" className="hover:text-slate-900 underline-offset-2 hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-slate-900">Workbench</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                CannonBench HTTP Load &amp; Stress Testing Workbench
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                CannonBench is an open-source HTTP/1.1 and HTTP/2 load testing workbench powered by
                Autocannon. It streams 1-second socket telemetry, computes binned latency
                percentiles from p50 to p99.9, evaluates automated SLO quality gates, and stores
                all run history locally in your browser with zero database footprint.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-medium text-indigo-600">
                <Link href="/" className="hover:underline">
                  Overview &amp; Benchmarks
                </Link>
                <a
                  href="/llms.txt"
                  className="hover:underline"
                >
                  llms.txt
                </a>
                <a
                  href="/llms-full.txt"
                  className="hover:underline"
                >
                  llms-full.txt
                </a>
                <a
                  href={siteConfig.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  GitHub Repository
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-base font-semibold text-slate-900">
                How to Run a Load Test
              </h2>
              <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-600">
                <li>
                  Enter a target API URL or paste any <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">curl</code> command directly into the workbench.
                </li>
                <li>
                  Select <strong>Native Engine</strong> for unconstrained raw TCP sockets or{' '}
                  <strong>Browser Engine</strong> for client-side fetch timing.
                </li>
                <li>
                  Configure concurrency, duration, load pattern (Constant, Ramp, or Spike), and
                  optional SLO thresholds.
                </li>
                <li>
                  Click <strong>Run Benchmark</strong> to inspect live RPS, latency percentiles,
                  and export HTML, PDF, or Markdown reports.
                </li>
              </ol>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-semibold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {FAQ_DATA.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm"
                >
                  <summary className="cursor-pointer font-medium text-slate-900 list-none flex items-center justify-between gap-2">
                    <span>{item.q}</span>
                    <span className="text-slate-400 group-open:rotate-45 transition-transform text-base leading-none">
                      +
                    </span>
                  </summary>
                  <p className="mt-2 text-slate-600 leading-relaxed text-xs sm:text-sm">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
