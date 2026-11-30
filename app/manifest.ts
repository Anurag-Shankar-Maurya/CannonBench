import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — Autocannon Load & Stress Testing`,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: '/app',
    scope: '/',
    display: 'standalone',
    background_color: '#0B0F19',
    theme_color: '#4F46E5',
    categories: ['developer', 'utilities', 'productivity'],
    shortcuts: [
      {
        name: 'Launch Workbench',
        short_name: 'Workbench',
        description: 'Open the live HTTP load & stress testing workbench',
        url: '/app',
      },
      {
        name: 'Home & Documentation',
        short_name: 'Home',
        description: 'View CannonBench architecture, features, and FAQ',
        url: '/',
      },
    ],
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
