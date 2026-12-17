import { BookOpen, Coffee, Layers3, Map, NotebookText } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { NotFound } from '../app/App'
import { usePageTitle } from '../app/usePageTitle'
import { Breadcrumbs } from '../components/layout/Layout'
import { chapters, subjectOf, subjectPath } from '../content/library'

export default function SubjectPage() {
  const subject = subjectOf(useParams().subject ?? '')
  usePageTitle(subject?.name)
  if (!subject) return <NotFound />
  const path = subjectPath(subject.id)
  const live = chapters.filter(chapter => chapter.subjectId === subject.id)
  return <div className="page">
    <Breadcrumbs items={[{ label: 'Library', to: '/library' }, { label: subject.name }]} />
    <header className="subpage-intro"><div className="tile-icon"><Coffee size={22} /></div><h1>{subject.name}</h1><p>{subject.description}</p></header>
    <div className="subject-links">
      <Link to={`${path}/roadmap`} className="surface quick-tile"><span className="tile-icon lilac"><Map size={19} /></span><span><small>{subject.volumes.length} volumes</small><strong>Explore the roadmap</strong></span></Link>
      <Link to={`${path}/handbook-guide`} className="surface quick-tile"><span className="tile-icon sand"><NotebookText size={19} /></span><span><small>Approach and sources</small><strong>Read the Handbook Guide</strong></span></Link>
    </div>
    <div className="section-title"><h2>Available chapters</h2><span>{live.length} published</span></div>
    {live.map(chapter => <article key={chapter.id} className="surface chapter-listing"><span className="tile-icon"><BookOpen size={22} /></span><div><small>Chapter {chapter.number}</small><h3><Link to={chapter.path}>{chapter.title}</Link></h3><p>{chapter.description}</p><Link className="button primary" to={chapter.path}>Read chapter</Link></div></article>)}
    <div className="section-title"><h2>Volumes</h2></div>
    <div className="volume-grid">{subject.volumes.map((volume, i) => <Link className="surface volume-card" key={volume.id} to={`${path}/roadmap#${volume.id}`}>
      <Layers3 size={19} /><div><small>Volume {i + 1} · {volume.chapters.length} chapters</small><h3>{volume.title}</h3><p>{volume.description}</p></div>
    </Link>)}</div>
  </div>
}
