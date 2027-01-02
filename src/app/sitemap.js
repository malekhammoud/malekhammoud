import { getAllLogs } from '@/lib/logs'
import { getAllProjects } from '@/lib/projects'
import { siteConfig } from '@/lib/site'

export const dynamic = 'force-static'

const STATIC_ROUTES = [
  { path: '', priority: 1.0, changeFrequency: 'monthly' },
  { path: '/projects', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/write-ups', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/resume', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/ai-search', priority: 0.8, changeFrequency: 'monthly' },
]

export default async function sitemap() {
  // No lastModified on routes without a real edit date: stamping every URL
  // with the build time tells crawlers nothing and teaches them to ignore it.
  const entries = STATIC_ROUTES.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  try {
    const projects = getAllProjects()
    entries.push(
      ...projects.map((project) => ({
        url: `${siteConfig.url}/projects/${project.slug}`,
        changeFrequency: 'monthly',
        priority: 0.8,
      })),
    )
  } catch (error) {
    console.error('[sitemap] could not load projects:', error)
  }

  try {
    const logs = getAllLogs()
    entries.push(
      ...logs.map((log) => ({
        url: `${siteConfig.url}/write-ups/${log.slug}`,
        ...(log.date ? { lastModified: new Date(log.date) } : {}),
        changeFrequency: 'monthly',
        priority: 0.7,
      })),
    )
  } catch (error) {
    console.error('[sitemap] could not load logs:', error)
  }

  return entries
}
