import type { Metadata, Viewport } from 'next';
import { siteConfig } from '@/config/site';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#F8FAFC',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Autocannon HTTP Load Testing Workbench`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
  creator: siteConfig.author.name,
  publisher: siteConfig.name,
  category: 'Developer Tools',
  applicationName: siteConfig.name,
  generator: 'Next.js',
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Autocannon HTTP Load Testing Workbench`,
    description:
      'Autocannon raw socket performance meets real-time streaming telemetry, binned percentile histograms, and automated SLO gates. Zero database footprint.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} — Autocannon HTTP Load Testing Workbench`,
    description:
      'Autocannon raw socket performance meets real-time streaming telemetry, binned percentile histograms, and automated SLO gates.',
    creator: siteConfig.twitterHandle,
  },
  other: {
    'page-type': 'software',
    'site-kind': 'software',
    'geo.region': 'US',
    'geo.placename': 'Global Edge',
    rating: 'general',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="software" className="scroll-smooth light">
      <head>
        <link
          rel="search"
          type="application/opensearchdescription+xml"
          title={siteConfig.name}
          href="/opensearch.xml"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Public+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="geo.region" content="US" />
        <meta name="geo.placename" content="Global Edge" />
      </head>
      <body
        className="bg-[#F8FAFC] text-[#0F172A] font-sans antialiased selection:bg-indigo-100 selection:text-indigo-950"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
