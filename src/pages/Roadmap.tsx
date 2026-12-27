import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ChevronDown, CircleCheck, Flag } from 'lucide-react'
import { NotFound } from '../app/App'
import { VolumeArt } from '../components/layout/Illustrations'
import { availableChapter, chapters, subjectOf, subjectPath } from '../content/library'
import { useProgress } from '../progress/context'

export default function Roadmap() {
  const { hash } = useLocation()
  const subject = subjectOf(useParams().subject ?? '')
  const { data } = useProgress()
  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (!target) return
    const volume = target.closest('details')
    if (volume) volume.open = true
    const topics=target.matches('li')?target.querySelector('details'):null
    if(topics)topics.open=true
    target.scrollIntoView({ block: 'start' })
  }, [hash, subject])
  if (!subject) return <NotFound />
  const published = chapters.filter(chapter => chapter.subjectId === subject.id)
  const total = subject.volumes.reduce((sum, volume) => sum + volume.chapters.length, 0)
  return <div className="page roadmap-page">
    <header className="subpage-intro"><h1>Handbook roadmap</h1><p>{subject.volumes.length} volumes and {total} chapters, from foundational concepts through production projects.</p></header>
    <div className="roadmap-layout">
    <div className="roadmap-metrics">
      <div><small>Published</small><strong>{published.length} / {total} chapters</strong><small>{((published.length / total) * 100).toFixed(2)}%</small></div>
      <div><small>Completed by you</small><strong>{published.filter(chapter => data.chapters.includes(chapter.id)).length} / {published.length} available</strong></div>
      <Link to={`${subjectPath(subject.id)}/handbook-guide`} className="button">Handbook guide</Link>
    </div>
    <div className="roadmap-list">
      {subject.volumes.map((volume, index) => {
        const available = published.filter(chapter => chapter.volumeId === volume.id).length
        return <details className={'roadmap-volume tone-'+index} key={volume.id} id={volume.id} open={index === 0 || undefined}>
        <summary><VolumeArt index={index}/><span><small className="micro">Vol. {String(index + 1).padStart(2, '0')}</small><strong>{volume.title}</strong></span>
          <small className="push">{available} of {volume.chapters.length} available</small><ChevronDown size={18} /></summary>
        <p>{volume.description}</p>
        <ol start={volume.chapters[0]?.number}>
          {volume.chapters.map(entry => {
            const chapter = availableChapter(subject.id, entry.number)
            const done = chapter && data.chapters.includes(chapter.id)
            return <li key={entry.number} id={`chapter-${entry.number}`}>
              <span className="chapter-no">{String(entry.number).padStart(2, '0')}</span>
              <div><div className="roadmap-chapter-title"><h3>{chapter ? <Link to={chapter.path}>{entry.title}</Link> : entry.title}</h3>{!done && <span className={chapter ? "available" : ""}>{chapter ? 'Available' : 'Upcoming'}</span>}{done && <span className="available"><CircleCheck size={13} /> Completed</span>}</div>
              {chapter&&data.visits[0]?.chapterId===chapter.id&&<small className="milestone">Last read</small>}
              {chapter&&<Link className="roadmap-tracker" to={'/progress#track-'+chapter.id}>
                {chapter.sections.filter(s=>data.sections.includes(s.id)).length} / {chapter.sections.length} topics complete <span aria-hidden="true">→</span>
              </Link>}
              <p>{entry.description}</p>{entry.topics.length > 0 && <details className="topic-details"><summary>Topics ({entry.topics.length})</summary><ul className="topics">{entry.topics.map(topic => <li key={topic}>{topic}</li>)}</ul></details>}</div>
            </li>
          })}
        </ol>
        {volume.project && <div className="volume-project"><Flag size={19} /><p><strong>Volume project</strong>{volume.project}</p></div>}
      </details>})}
    </div></div>
  </div>
}
