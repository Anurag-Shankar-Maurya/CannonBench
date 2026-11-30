import React from 'react';
import type { Metadata } from 'next';
import SmoothScrollProvider from '@/components/landing/SmoothScrollProvider';
import ScrollProgressBar from '@/components/landing/ScrollProgressBar';
import LandingNavbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import EcosystemLogos from '@/components/landing/EcosystemLogos';
import KineticParadigms from '@/components/landing/KineticParadigms';
import HowItWorksCards from '@/components/landing/HowItWorksCards';
import TransformationStepper from '@/components/landing/TransformationStepper';
import InstallCommandBox from '@/components/landing/InstallCommandBox';
import DesktopShowcase from '@/components/landing/DesktopShowcase';
import FaqGrid from '@/components/landing/FaqGrid';
import RadiantCtaAndFooter from '@/components/landing/RadiantCtaAndFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { FAQ_DATA } from '@/lib/faq-data';
import {
  buildFaqSchema,
  buildGraphSchema,
  buildPersonSchema,
  buildSoftwareAppSchema,
  buildWebSiteSchema,
} from '@/lib/seo/schema';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description:
    'Dual-engine HTTP load testing streamed in real-time. Run raw TCP Autocannon sockets or high-precision browser fetch timing with instant percentile histograms, cURL auto-import, and automated SLA regression gates.',
  alternates: {
    canonical: '/',
  },
};

export default function LandingHomePage() {
  const jsonLd = buildGraphSchema([
    buildWebSiteSchema(),
    buildPersonSchema(),
    buildSoftwareAppSchema(),
    buildFaqSchema(FAQ_DATA),
  ]);

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FBFBFB] text-[#0F172A] flex flex-col font-sans selection:bg-orange-500 selection:text-white">
        {/* Search Engine & AI Agent Microdata */}
        <JsonLd data={jsonLd} />

        {/* Global Reading Scroll Progress Line & Quick Navigation Pill */}
        <ScrollProgressBar />

        {/* Top Navbar */}
        <LandingNavbar />

        {/* Main Content Sections */}
        <main className="flex-1">
          {/* 1. Hero with radiant horizon, preset pills, and interactive workbench */}
          <HeroSection />

          {/* 2. Ecosystem integration logos */}
          <EcosystemLogos />

          {/* 3. The Draw: Kinetic paradigms vertical scrubber */}
          <KineticParadigms />

          {/* 4. How it works: 3 detailed feature cards */}
          <HowItWorksCards />

          {/* 5. Before and After: 5-stage transformation stepper */}
          <TransformationStepper />

          {/* 6. Install & Run: Tabbed CLI & CI/CD box */}
          <InstallCommandBox />

          {/* 7. Desktop & Workbench app showcase card */}
          <DesktopShowcase />

          {/* 8. Questions: 2-column FAQ grid */}
          <FaqGrid />
        </main>

        {/* 9. Radiant CTA Banner & Dark Footer with Giant Watermark */}
        <RadiantCtaAndFooter />
      </div>
    </SmoothScrollProvider>
  );
}
