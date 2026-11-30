import { siteConfig } from '@/config/site';
import { FAQ_DATA } from '@/lib/faq-data';

export async function GET() {
  const faqSection = FAQ_DATA.map((item) => `### ${item.q}\n${item.a}`).join('\n\n');

  const content = `# ${siteConfig.name} — Full Technical Reference for LLMs & AI Search
> ${siteConfig.tagline}

- **Canonical URL:** ${siteConfig.url}
- **Workbench App:** ${siteConfig.url}/app
- **Repository:** ${siteConfig.repoUrl}
- **Author:** ${siteConfig.author.name} (${siteConfig.author.url})
- **License:** MIT Open Source
- **Category:** Developer Tools, HTTP Load Testing, API Benchmarking, Performance Engineering

## Overview
${siteConfig.description}

## Detailed Capabilities
1. **Dual Execution Engines**
   - **Native Node.js Engine (\`native\`):** Executes directly via raw Node.js TCP sockets using Autocannon, streaming 1-second telemetry ticks over Server-Sent Events (\`POST /api/benchmark\`). Bypasses browser RFC 2616 6-connection-per-host limits to sustain 25–500+ concurrent connections, HTTP pipelining (\`-p\`), and worker threads (\`-w\`).
   - **Browser Edge Engine (\`browser\`):** Pure client-side \`fetch()\` load runner with High-Resolution Resource Timing API metrics for real-world client latency measurement without backend dependencies.

2. **Real-Time Telemetry & Percentiles**
   - 1-second interval streaming curves for Requests/sec (RPS), Network Egress (KB/s), and Latency percentiles ($p50$, $p90$, $p99$).
   - Binned logarithmic latency histograms (<= 5ms to > 3000ms) to reveal multimodal distribution spikes and tail outliers.
   - Apdex score calculation and side-by-side run delta comparisons.

3. **Smart cURL Auto-Import & URL Sanitization**
   - Paste any cURL command (\`Ctrl+V\`) anywhere on the workbench to extract HTTP Method, URL, Headers, and formatted JSON bodies.
   - Cleans terminal copy-paste artifacts (\`\\?\`, \`\\&\`), normalizes duplicate slashes, and preserves trailing slashes for frameworks like Django.
   - Generates shell-safe \`npx autocannon\` CLI commands.

4. **Multi-Step Request Chaining & Dynamic Tokens**
   - Chain sequential dependent HTTP requests in a single scenario.
   - Extract dynamic response variables via JSONPath (e.g., \`$.auth.token\` -> \`{{authToken}}\`).
   - Supports dynamic tokens: \`{{$uuid}}\`, \`{{$timestamp}}\`, \`{{$random_int}}\`, and native \`[<id>]\` replacement.

5. **Load Patterns & Autocannon CLI Parity**
   - Patterns: Constant, Ramp-Up, Spike (Baseline -> Burst -> Recovery), Soak, and Rate-Paced (\`--overallRate\`, \`--connectionRate\`).
   - Modifiers: Warmup phase (\`-W\`), Coordinated Omission correction (\`-C\`), Error Bailout (\`-B\`), Response Body verification (\`-E\`), and HAR file replay.

6. **Automated SLO Quality Gates & Diagnostics**
   - Configure pass/fail thresholds for median $p50$ latency, tail $p99$ latency, maximum error rate %, and minimum RPS.
   - Automated root-cause diagnostics for event-loop blockages, worker starvation, HTTP 429 rate limits, and 5xx saturation.

7. **Executive Exports & Zero-DB Privacy**
   - Export reports to print-ready HTML, PDF, Markdown, JSON backup, and GitHub Actions CI workflows.
   - 100% Zero-Database architecture: All run history and presets persist locally in browser \`localStorage\`.

## How to Use CannonBench
1. Open the interactive workbench at ${siteConfig.url}/app (or paste a target URL / cURL command).
2. Choose **Native Engine** for unconstrained raw TCP sockets or **Browser Engine** for client-side fetch timing.
3. Configure concurrency, duration, load pattern (Constant, Ramp, Spike), headers, body, and optional SLO thresholds.
4. Click **Run Benchmark** to stream 1-second live telemetry, inspect percentile histograms, and export your report.

## Frequently Asked Questions
${faqSection}

## Keywords
${siteConfig.keywords.join(', ')}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
