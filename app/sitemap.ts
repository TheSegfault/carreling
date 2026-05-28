import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://maxime-maret-carrelage.ch';
  const now = new Date();
  return [
    {
      url: base + '/',
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: base + '/mentions-legales',
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
