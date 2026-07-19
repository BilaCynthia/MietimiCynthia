import { MetadataRoute } from 'next'
import { getAllCaseStudies } from '@/lib/case-studies'
 
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mietimicynthia.com'
  
  const studies = getAllCaseStudies();
  const caseStudyUrls = studies.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    ...caseStudyUrls,
  ]
}
