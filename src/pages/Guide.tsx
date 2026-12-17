import { use } from 'react'
import { useParams } from 'react-router-dom'
import type { MDXContent } from 'mdx/types'
import { NotFound } from '../app/App'
import { usePageTitle } from '../app/usePageTitle'
import { Article } from '../components/content/Article'
import { Breadcrumbs } from '../components/layout/Layout'
import { loadArticle } from '../content/articles'
import { subjectOf, subjectPath } from '../content/library'

const guides = new Map<string, Promise<MDXContent>>()

export default function Guide() {
  const subject = subjectOf(useParams().subject ?? '')
  usePageTitle('Handbook Guide')
  if (!subject) return <NotFound />
  if (!guides.has(subject.guide)) guides.set(subject.guide, loadArticle(subject.guide))
  const Content = use(guides.get(subject.guide)!)
  return <div className="page guide-page">
    <Breadcrumbs items={[{ label: 'Library', to: '/library' }, { label: subject.name, to: subjectPath(subject.id) }, { label: 'Handbook Guide' }]} />
    <header className="subpage-intro"><div className="eyebrow">{subject.name}</div><h1>Handbook Guide</h1><p>Source assessment, syllabus mapping, and a worked example of how the handbook teaches a topic.</p></header>
    <Article Content={Content} />
  </div>
}
