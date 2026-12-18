import type { MetadataRoute } from 'next'

const base = 'https://www.santhanakrishnan.dev' // use ONE version everywhere

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/experience', '/projects', '/products', '/blog', '/lab', '/about', '/contact']
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }))
}
