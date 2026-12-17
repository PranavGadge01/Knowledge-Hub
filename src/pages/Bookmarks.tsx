import { Bookmark, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../app/usePageTitle'
import { Breadcrumbs } from '../components/layout/Layout'
import { chapters, sectionHref, subjectOf } from '../content/library'
import { useProgress } from '../progress/context'

export default function Bookmarks() {
  usePageTitle('Bookmarks')
  const { data, toggle } = useProgress()
  const items = chapters.flatMap(chapter => {
    const subject = subjectOf(chapter.subjectId)
    return [
      ...(data.bookmarks.includes(chapter.id) ? [{ id: chapter.id, title: chapter.title, to: chapter.path, label: `${subject?.name ?? ''} · Chapter` }] : []),
      ...chapter.sections.filter(section => data.bookmarks.includes(section.id)).map(section => ({ id: section.id, title: section.title, to: sectionHref(chapter, section.anchor), label: `${chapter.title} · Section ${section.number}` })),
    ]
  })
  return <div className="page">
    <Breadcrumbs items={[{ label: 'Bookmarks' }]} />
    <header className="subpage-intro"><h1>Bookmarks</h1><p>Return to saved chapters and sections.</p></header>
    {items.length ? <ul className="surface saved-list">{items.map(item => <li key={item.id}>
      <span className="tile-icon"><Bookmark size={18} /></span><span><small>{item.label}</small><Link to={item.to}>{item.title}</Link></span>
      <button type="button" className="icon-button push" title="Remove bookmark" aria-label={`Remove bookmark for ${item.title}`} onClick={() => toggle('bookmarks', item.id)}><X size={18} /></button>
    </li>)}</ul> : <section className="empty surface"><Bookmark size={26} /><h2>No bookmarks yet</h2><p>Use the bookmark button next to a chapter or section title.</p><Link className="button primary" to="/library">Browse library</Link></section>}
  </div>
}
