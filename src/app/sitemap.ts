import type { MetadataRoute } from 'next'
import { PERSON } from '@/lib/site'
import { PROJECTS } from '@/data/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: PERSON.siteUrl, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...PROJECTS.map((p) => ({
      url: `${PERSON.siteUrl}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    })),
  ]
}
