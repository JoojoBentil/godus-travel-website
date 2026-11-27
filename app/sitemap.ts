import type { MetadataRoute } from 'next';
import { destinations } from '@/data/destinations';

const BASE_URL = 'https://www.godustravelandtouragency.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL,                          priority: 1.0,  changeFrequency: 'weekly'  as const },
    { url: `${BASE_URL}/about`,               priority: 0.8,  changeFrequency: 'monthly' as const },
    { url: `${BASE_URL}/services`,            priority: 0.9,  changeFrequency: 'weekly'  as const },
    { url: `${BASE_URL}/destinations`,        priority: 0.9,  changeFrequency: 'weekly'  as const },
    { url: `${BASE_URL}/packages`,            priority: 0.9,  changeFrequency: 'weekly'  as const },
    { url: `${BASE_URL}/plan-your-trip`,      priority: 1.0,  changeFrequency: 'monthly' as const },
    { url: `${BASE_URL}/gallery`,             priority: 0.7,  changeFrequency: 'weekly'  as const },
    { url: `${BASE_URL}/travel-guide`,        priority: 0.8,  changeFrequency: 'monthly' as const },
    { url: `${BASE_URL}/reviews`,             priority: 0.7,  changeFrequency: 'weekly'  as const },
    { url: `${BASE_URL}/faq`,                 priority: 0.7,  changeFrequency: 'monthly' as const },
    { url: `${BASE_URL}/contact`,             priority: 0.8,  changeFrequency: 'monthly' as const },
  ];

  const destinationPages = destinations.map((d) => ({
    url: `${BASE_URL}/destinations/${d.id}`,
    priority: 0.7 as number,
    changeFrequency: 'monthly' as const,
  }));

  return [...staticPages, ...destinationPages];
}
