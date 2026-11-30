#!/usr/bin/env node

/**
 * Post-deploy IndexNow ping script for Bing, DuckDuckGo, Yandex, and Copilot.
 * Usage:
 *   NEXT_PUBLIC_SITE_URL=https://cannonbench.anuragshankarmaurya.in INDEXNOW_KEY=<key> node scripts/indexnow.mjs
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cannonbench.anuragshankarmaurya.in').replace(/\/+$/, '');
const key = process.env.INDEXNOW_KEY?.trim();

if (!key) {
  console.error('Missing INDEXNOW_KEY environment variable. Set INDEXNOW_KEY and host it at /<INDEXNOW_KEY>.txt.');
  process.exit(1);
}

const host = new URL(siteUrl).host;
const urlList = [
  `${siteUrl}/`,
  `${siteUrl}/app`,
  `${siteUrl}/llms.txt`,
  `${siteUrl}/llms-full.txt`,
];

const payload = {
  host,
  key,
  keyLocation: `${siteUrl}/${key}.txt`,
  urlList,
};

async function main() {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  const body = await response.text();
  if (!response.ok) {
    console.error(`IndexNow ping failed (${response.status}): ${body}`);
    process.exit(1);
  }

  console.log(`IndexNow ping succeeded (${response.status}) for ${urlList.length} URLs on ${host}.`);
}

main().catch((err) => {
  console.error('IndexNow ping error:', err);
  process.exit(1);
});
