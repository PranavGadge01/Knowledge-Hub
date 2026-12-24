import { use, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import type { MDXContent } from 'mdx/types'
import { Lightbox } from 'fumadocs-ui/components/image-zoom'
import { NotFound } from '../app/App'
import { Article } from '../components/content/Article'
import { Breadcrumbs } from '../components/layout/Layout'
import { loadArticle } from '../content/articles'
import { subjectOf, subjectPath } from '../content/library'

const guides = new Map<string, Promise<MDXContent>>()

export default function Guide() {
  const subject = subjectOf(useParams().subject ?? '')
  const { hash } = useLocation()
  const content = useRef<HTMLDivElement>(null)
  const [headings,setHeadings] = useState<{ title:string; id:string }[]>([])
  useLayoutEffect(() => {
    const titles = content.current?.querySelectorAll('.article > h2')
    if (titles) setHeadings(Array.from(titles,(el,i) => {
      el.id ||= 'guide-'+(i+1)
      return { title:el.textContent || '', id:el.id }
    }))
  }, [subject])
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash,headings])
  if (!subject) return <NotFound />
  if (!guides.has(subject.guide)) guides.set(subject.guide, loadArticle(subject.guide))
  const Content = use(guides.get(subject.guide)!)
  return <div className="page guide-page">
    <Breadcrumbs items={[{ label: 'Library', to: '/library' }, { label: subject.name, to: subjectPath(subject.id) }, { label: 'Handbook Guide' }]} />
    <header className="subpage-intro"><h1>Handbook Guide</h1><p>Source assessment, syllabus mapping, and a worked example of how the handbook teaches a topic.</p></header>
    <div className="guide-layout">
      <nav className="guide-index" aria-label="Handbook topics"><h2>In this guide</h2>
        {headings.map(h => <Link to={'#'+h.id} key={h.id} aria-current={hash==='#'+h.id ? 'location' : undefined}>{h.title}</Link>)}
      </nav>
      <div ref={content}><Lightbox><Article Content={Content} /></Lightbox></div>
    </div>
  </div>
}
