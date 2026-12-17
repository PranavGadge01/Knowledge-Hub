import { ArrowRight, BookOpen, Bookmark, ChevronRight, Clock3, CodeXml, Coffee, Cpu, FileCode2, LibraryBig, ListChecks, Map, NotebookText, TriangleRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../app/config'
import { usePageTitle } from '../app/usePageTitle'
import { chapters, chapterOf, sectionsCount, subjectOf, subjectPath, subjects } from '../content/library'
import { useProgress } from '../progress/context'
import { Breadcrumbs } from '../components/layout/Layout'

export function PipelineArt() {
  return <div className="pipeline-art" aria-hidden="true">
    <div className="pipeline-node pipeline-source"><FileCode2 size={20} /><span>Source</span><small>.java</small></div>
    <div className="pipeline-node pipeline-bytecode"><CodeXml size={20} /><span>Bytecode</span><small>.class</small></div>
    <div className="pipeline-node pipeline-jvm"><Cpu size={25} /><span>JVM</span><small>Runtime</small></div>
    <div className="pipeline-line line-a" /><div className="pipeline-line line-b" /><div className="pipeline-line line-c" />
    <div className="pipeline-terminal"><span>›</span> Hello Java</div>
  </div>
}

export function LibraryHome({ catalog = false }: { catalog?: boolean }) {
  const { data } = useProgress()
  usePageTitle(catalog ? 'Library' : undefined)
  const last = data.visits[0]
  const resume = last && chapterOf(last.chapterId)
  const first = chapters[0]
  const current = resume ?? first
  const currentSubject = current ? subjectOf(current.subjectId) : undefined
  const currentVolume = currentSubject?.volumes.find(volume => volume.id === current.volumeId)
  const available = chapters.length
  const count = subjects.reduce((sum, subject) => sum + subject.volumes.reduce((n, volume) => n + volume.chapters.length, 0), 0)
  const completed = chapters.filter(chapter => data.chapters.includes(chapter.id)).length
  const doneSections = chapters.reduce((total, chapter) => total + chapter.sections.filter(section => data.sections.includes(section.id)).length, 0)
  const bookmarks = chapters.flatMap(chapter => [
    ...(data.bookmarks.includes(chapter.id) ? [{ title: chapter.title, to: chapter.path }] : []),
    ...chapter.sections.filter(section => data.bookmarks.includes(section.id)).map(section => ({ title: section.title, to: `${chapter.path}#${section.anchor}` })),
  ])
  const visited = data.visits.flatMap(visit => {
    const chapter = chapterOf(visit.chapterId)
    return chapter ? [{ title: chapter.title, to: `${chapter.path}?resume=1` }] : []
  })
  return <div className="page home-page">
    {catalog ? <Breadcrumbs items={[{ label: 'Library' }]} /> : <div className="eyebrow home-kicker"><LibraryBig size={16} /> Personal learning library</div>}
    <header className="home-intro">
      <h1>{catalog ? 'The library' : site.name}</h1>
      <p>{site.description}</p>
    </header>
    <div className="section-title"><h2>Subjects</h2><span>{subjects.length} {subjects.length === 1 ? 'subject' : 'subjects'}</span></div>
    <div className="home-grid">
      <div className="subject-grid">
        {subjects.map(subject => {
          const live = chapters.filter(chapter => chapter.subjectId === subject.id).length
          return <article key={subject.id} className="featured-subject">
            <div className="featured-copy">
              <span className="featured-icon"><Coffee size={21} /></span>
              <h3>{subject.name}</h3>
              <p>{subject.description}</p>
              <div className="featured-meta"><span>{subject.volumes.length} volumes</span><span>{live} {live === 1 ? 'chapter' : 'chapters'} available</span></div>
              <Link className="featured-link" to={subjectPath(subject.id)}>Explore {subject.shortName}<ArrowRight size={16} /></Link>
            </div>
            {subject.id === 'java' && <PipelineArt />}
          </article>
        })}
      </div>
      <section className="surface learn-panel">
        <div className="learn-heading"><span className="tile-icon"><ListChecks size={19} /></span><h3>Your learning</h3></div>
        <div className="learn-stat"><strong>{completed}</strong><span> / {available}</span></div>
        <p>Available chapters completed</p>
        <progress className="meter" max={available || 1} value={completed} aria-label="Available chapters completed" />
        <div className="learn-breakdown">
          <span>Sections completed <b>{doneSections}/{sectionsCount}</b></span>
          <span>Chapters published <b>{available}/{count}</b></span>
        </div>
        <Link to="/progress" className="subtle-link">View learning progress <ChevronRight size={15} /></Link>
      </section>
    </div>
    {current && currentSubject && <section className="home-reading">
      <div className="section-title"><h2>{resume ? 'Continue reading' : 'Start learning'}</h2>{!catalog && <Link className="subtle-link" to="/library">Browse library <ChevronRight size={15} /></Link>}</div>
      <div className="quick-grid">
        <Link className="surface quick-tile" to={resume ? `${resume.path}?resume=1` : current.path}>
          <span className="tile-icon"><BookOpen size={19} /></span><span><small>{currentVolume?.title} · Chapter {current.number}</small><strong>{current.title}</strong></span><ChevronRight size={17} className="push" />
        </Link>
        <Link className="surface quick-tile" to={`${subjectPath(current.subjectId)}/roadmap`}>
          <span className="tile-icon lilac"><Map size={19} /></span><span><small>{currentSubject.name}</small><strong>Handbook roadmap</strong></span><ChevronRight size={17} className="push" />
        </Link>
        <Link className="surface quick-tile" to={`${subjectPath(current.subjectId)}/handbook-guide`}>
          <span className="tile-icon sand"><NotebookText size={19} /></span><span><small>{currentSubject.name}</small><strong>Handbook guide</strong></span><ChevronRight size={17} className="push" />
        </Link>
      </div>
    </section>}
    <div className="home-discovery">
      <Shelf title="Recently read" icon={<Clock3 size={18} />} entries={visited} fallback="Chapters you open will appear here." />
      <Shelf title="Bookmarked topics" icon={<Bookmark size={18} />} entries={bookmarks} fallback="Bookmark a chapter or section to find it here." />
    </div>
  </div>
}

function Shelf({ title, icon, entries, fallback }: { title: string; icon: React.ReactNode; entries: { title: string; to: string }[]; fallback: string }) {
  return <section className="shelf"><h2>{icon}{title}</h2>
    {entries.length ? <ul>{entries.slice(0, 4).map(entry => <li key={entry.to}><Link to={entry.to}><TriangleRight size={13} />{entry.title}</Link></li>)}</ul> : <p>{fallback}</p>}
  </section>
}
