import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ChevronDown, CircleCheck, Flag } from 'lucide-react'
import { NotFound } from '../app/App'
import { usePageTitle } from '../app/usePageTitle'
import { Breadcrumbs } from '../components/layout/Layout'
import { availableChapter, chapters, subjectOf, subjectPath } from '../content/library'
import { useProgress } from '../progress/context'

export default function Roadmap() {
  const { hash } = useLocation()
  const subject = subjectOf(useParams().subject ?? '')
  const { data } = useProgress()
  usePageTitle('Handbook roadmap')
  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (!target) return
    const volume = target.closest('details')
    if (volume) volume.open = true
    target.scrollIntoView({ block: 'start' })
  }, [hash, subject])
  if (!subject) return <NotFound />
  const published = chapters.filter(chapter => chapter.subjectId === subject.id)
  const total = subject.volumes.reduce((sum, volume) => sum + volume.chapters.length, 0)
  return <div className="page roadmap-page">
    <Breadcrumbs items={[{ label: 'Library', to: '/library' }, { label: subject.name, to: subjectPath(subject.id) }, { label: 'Roadmap' }]} />
    <header className="subpage-intro"><h1>Handbook roadmap</h1><p>{subject.volumes.length} volumes and {total} chapters, from foundational concepts through production projects.</p></header>
    <div className="roadmap-metrics surface">
      <div><small>Handbook availability</small><strong>{published.length} / {total} chapters</strong><small>{((published.length / total) * 100).toFixed(2)}%</small></div>
      <div><small>Personal completion</small><strong>{published.filter(chapter => data.chapters.includes(chapter.id)).length} / {published.length} available</strong></div>
      <Link to={`${subjectPath(subject.id)}/handbook-guide`} className="button">Read Handbook Guide</Link>
    </div>
    <div className="roadmap-list">
      {subject.volumes.map((volume, index) => {
        const available = published.filter(chapter => chapter.volumeId === volume.id).length
        const percent = (100 * available / volume.chapters.length).toFixed(2)
        return <details className="surface roadmap-volume" key={volume.id} id={volume.id} open={index === 0 || undefined}>
        <summary><span className="tile-icon">{String(index + 1).padStart(2, '0')}</span><span><strong>{volume.title}</strong><small>{volume.chapters.length} chapters</small></span><ChevronDown className="push" size={17} /></summary>
        <p>{volume.description}</p>
        <p>{available} of {volume.chapters.length} chapters available · {percent}%</p>
        <ol start={volume.chapters[0]?.number}>
          {volume.chapters.map(entry => {
            const chapter = availableChapter(subject.id, entry.number)
            const done = chapter && data.chapters.includes(chapter.id)
            return <li key={entry.number} id={`chapter-${entry.number}`}>
              <span className="chapter-no">{String(entry.number).padStart(2, '0')}</span>
              <div><div className="roadmap-chapter-title"><h3>{chapter ? <Link to={chapter.path}>{entry.title}</Link> : entry.title}</h3><span className={`pill ${chapter ? 'active' : ''}`}>{chapter ? 'Available' : 'Upcoming'}</span>{done && <span className="pill active"><CircleCheck size={13} /> Completed</span>}</div>
              <p>{entry.description}</p>{entry.topics.length > 0 && <ul className="topics">{entry.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>}</div>
            </li>
          })}
        </ol>
        {volume.project && <div className="volume-project"><Flag size={19} /><p><strong>Volume project</strong>{volume.project}</p></div>}
      </details>})}
    </div>
  </div>
}
