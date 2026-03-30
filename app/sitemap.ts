import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://shahfaisalkhalil.com'

  // Main pages
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]

  // Add project pages if they exist
  const projects: string[] = [
    // Add your project slugs here
    // 'project-1',
    // 'project-2',
  ]

  projects.forEach((project) => {
    routes.push({
      url: `${baseUrl}/projects/${project}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    })
  })

  // Add static pages
  const staticPages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    {
      path: '/about',
      priority: 0.9,
      changeFrequency: 'monthly',
    },
    {
      path: '/contact',
      priority: 0.7,
      changeFrequency: 'yearly',
    },
  ]

  staticPages.forEach((page) => {
    routes.push({
      url: `${baseUrl}${page.path}`,
      lastModified: new Date(),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })
  })

  return routes
}
