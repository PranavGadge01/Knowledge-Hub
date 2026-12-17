import { site } from '../app/config'
import { chapters, subjectPath, subjects } from '../content/library'

export type SeoPage = {
  path: string
  title: string
  description: string
  type: 'website' | 'article'
  noindex?: boolean
}

function siteOrigin() {
  const configured = import.meta.env.VITE_SITE_URL || 'https://knowledge-hub-five-flame.vercel.app'
  const url = new URL(configured)
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('VITE_SITE_URL must be an HTTPS origin.')
  }
  return url.origin
}

export const canonicalOrigin = siteOrigin()
export const pageUrl = (path: string) => new URL(path, canonicalOrigin).href
const branded = (title: string) => `${title} · ${site.name}`

export const publicPages: SeoPage[] = [
  { path: '/', title: 'Knowledge Hub | Java Master Notes, Diagrams & Practice', description: 'Explore Java Master Notes with detailed lessons, interactive diagrams, quizzes, and hands-on practice covering core and advanced Java topics.', type: 'website' },
  { path: '/library', title: branded('Library'), description: 'Browse the Knowledge Hub technical library, Java subjects, chapters and learning resources.', type: 'website' },
  ...subjects.flatMap(subject => [
    { path: subjectPath(subject.id), title: branded(subject.name), description: subject.description, type: 'website' as const },
    { path: `${subjectPath(subject.id)}/roadmap`, title: branded('Handbook roadmap'), description: `Explore the ${subject.name} roadmap, volumes and available chapters.`, type: 'website' as const },
    { path: `${subjectPath(subject.id)}/handbook-guide`, title: branded('Handbook Guide'), description: `Read the ${subject.name} handbook guide, source assessment and syllabus mapping.`, type: 'article' as const },
  ]),
  ...chapters.map(chapter => ({ path: chapter.path, title: branded(chapter.title), description: chapter.description, type: 'article' as const })),
]

export const utilityPages: SeoPage[] = [
  { path: '/bookmarks', title: branded('Bookmarks'), description: site.description, type: 'website', noindex: true },
  { path: '/progress', title: branded('Learning progress'), description: site.description, type: 'website', noindex: true },
  { path: '/search', title: branded('Search'), description: site.description, type: 'website', noindex: true },
]

export function seoPage(pathname: string): SeoPage {
  const path = pathname.replace(/\/+$/, '') || '/'
  return [...publicPages, ...utilityPages].find(page => page.path === path) ?? {
    path, title: branded('Page unavailable'), description: site.description, type: 'website', noindex: true,
  }
}

export function structuredData(page: SeoPage) {
  if (page.noindex) return null
  const url = pageUrl(page.path)
  if (page.path === '/') return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${url}#website`, name: site.name, url },
      { '@type': 'WebPage', '@id': `${url}#webpage`, name: page.title, description: page.description, url, isPartOf: { '@id': `${url}#website` } },
    ],
  }
  return page.type === 'article'
    ? { '@context': 'https://schema.org', '@type': 'LearningResource', name: page.title.replace(` · ${site.name}`, ''), description: page.description, url, learningResourceType: 'Lesson' }
    : { '@context': 'https://schema.org', '@type': 'WebPage', name: page.title, description: page.description, url }
}
