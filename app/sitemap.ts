import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';
import { services } from '@/data/services';

const LAST_MODIFIED = new Date('2026-11-29T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${SITE_URL}/services/${service.id}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...serviceEntries,
  ];
}

