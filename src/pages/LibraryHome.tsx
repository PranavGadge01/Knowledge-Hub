import { ArrowRight, BookOpen, Bookmark, Check, ChevronRight, Clock3, LibraryBig, Map } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from 'fumadocs-ui/components/tabs'
import { Link } from 'react-router-dom'
import { BrandName } from '../components/layout/Brand'
import { chapters, chapterOf, subjectPath, subjects } from '../content/library'
import type { Subject } from '../content/types'
import { useProgress } from '../progress/context'
import { PolarArt, VolumeArt } from '../components/layout/Illustrations'

const summaries = [
  'Language fundamentals, objects, collections and concurrency.',
  'JDBC, servlets, JSP and persistence with Hibernate.',
  'Dependency injection, Maven and Spring Boot.',
  'REST APIs, data access, testing and security.',
  'Service boundaries, messaging and resilience.',
  'Deploy and operate a complete application.',
]

function VolumeShelf({ subject }: { subject: Subject }) {
  const root = subjectPath(subject.id)
  return <div className="volume-shelf">{subject.volumes.map((volume, i) => {
    const available = chapters.filter(c => c.subjectId === subject.id && c.volumeId === volume.id)
    return <Link key={volume.id} to={root+(available.length ? '#'+volume.id : '/roadmap#'+volume.id)} className={'volume-cover tone-'+i}>
      <div className="cover-art"><span className="micro">Vol. {String(i+1).padStart(2,'0')}</span><VolumeArt index={i}/></div>
      <div className="cover-info">
        <h3>{volume.title}</h3>
        <p>{subject.id==='java' ? summaries[i] : volume.description}</p>
        <div>{available.length ? available.length + (available.length===1 ? ' chapter' : ' chapters') : 'Upcoming'}
          {!!available.length && <span>{available.reduce((n,c) => n+c.sections.length,0)} sections</span>}
          <ArrowRight className="push" size={18}/></div>
      </div>
    </Link>
  })}</div>
}

function VolumeBrowser({ subject, currentVolume }: { subject: Subject; currentVolume?: string }) {
  const { data } = useProgress()
  const volumes = subject.volumes.map((v, index) => ({
    ...v, index,
    entries: chapters.filter(chapter => chapter.subjectId === subject.id && chapter.volumeId === v.id),
  })).filter(v => v.entries.length)
  if (!volumes.length) return null
  const start = volumes.find(v => v.id === currentVolume) ?? volumes[0]
  return <Tabs defaultValue={start.id} className="volume-browser">
    <TabsList className="volume-choices" aria-label="Available volumes" activateOnFocus>
      {volumes.map(v => <TabsTrigger className={'volume-choice tone-'+v.index} key={v.id} value={v.id} aria-label={v.title}>
        <span className="spine"><VolumeArt index={v.index}/></span>
        <span className="volume-text">
          <span className="micro">Vol. {String(v.index+1).padStart(2,'0')}</span>
          <strong>{v.title}</strong>
          <span className="mobile-title">{v.id === 'spring-framework-and-boot' ? 'Spring' : v.title}</span>
          <small>{v.entries.length} {v.entries.length === 1 ? 'chapter' : 'chapters'}</small>
        </span>
        <ChevronRight size={17} className="push"/>
      </TabsTrigger>)}
    </TabsList>
    {volumes.map(v => <TabsContent className={'volume-panel tone-'+v.index} key={v.id} value={v.id}>
      <ol>
        {v.entries.map(chapter => {
          const complete = data.chapters.includes(chapter.id)
          const count = chapter.sections.filter(s => data.sections.includes(s.id)).length
          return <li key={chapter.id}><Link to={chapter.path}>
            <span className="index-number">{String(chapter.number).padStart(2,'0')}</span>
            <span>{chapter.title}</span>
            <small>{complete ? <><Check size={15}/> Complete</> : (count ? count+' / ' : '') +chapter.sections.length+' sections'}</small>
            <ArrowRight size={16}/>
          </Link></li>
        })}
      </ol>
      {v.chapters.length > v.entries.length && <Link className="upcoming-chapters" to={subjectPath(subject.id)+'/roadmap#'+v.id}>
        <Map size={16}/>View {v.chapters.length-v.entries.length} upcoming chapters on the roadmap<ChevronRight size={15}/>
      </Link>}
    </TabsContent>)}
  </Tabs>
}

export function LibraryHome({ catalog = false }: { catalog?: boolean }) {
  const { data } = useProgress()
  if (catalog) return <div className="page catalog-page">
    <header className="subpage-intro"><h1>The library</h1><p>Open a volume to find a chapter, or follow the roadmap from the beginning.</p></header>
    {subjects.map(subject => <section key={subject.id}>
      <div className="section-title">
        <h2>{subject.name}</h2>
        <Link className="text-link" to={subjectPath(subject.id)}>Explore {subject.shortName}<ArrowRight size={16}/></Link>
      </div>
      <VolumeShelf subject={subject}/>
      <div className="catalog-actions">
        <Link to={subjectPath(subject.id)+'/roadmap'}><Map size={18}/>Handbook roadmap<ChevronRight className="push" size={16}/></Link>
        <Link to={subjectPath(subject.id)+'/handbook-guide'}><BookOpen size={18}/>Handbook guide<ChevronRight className="push" size={16}/></Link>
      </div>
    </section>)}
  </div>

  const visit = data.visits[0]
  const last = visit && chapterOf(visit.chapterId)
  const current = last || chapters[0]
  const section = last?.sections.find(item => item.anchor === visit?.anchor)
  const recent = data.visits.slice(1,5).flatMap(item => {
    const chapter = chapterOf(item.chapterId)
    return chapter ? [{ title: chapter.title, to: chapter.path+'?resume=1' }] : []
  })
  const saved = chapters.flatMap(c => [
    ...(data.bookmarks.includes(c.id) ? [{ title: c.title, to: c.path }] : []),
    ...c.sections.filter(s => data.bookmarks.includes(s.id)).map(s => ({ title: s.title, to: c.path+'#'+s.anchor })),
  ])
  return <div className="page home-page">
    <header className="home-hero">
      <div className="hero-copy">
        <div className="micro"><span/>{subjects[0].name}</div>
        <h1><BrandName/></h1>
        <p>Learn Java from the JVM to Spring Boot with illustrated notes, runnable examples and hands-on practice.</p>
        <div className="hero-links">
          <Link className="button primary" to={last ? last.path+'?resume=1' : current.path}>{last ? 'Resume chapter' : 'Start reading'}<ArrowRight size={17}/></Link>
          <Link className="button" to="/library"><LibraryBig size={17}/>Browse library</Link>
        </div>
      </div>
      <div className="hero-illustration"><PolarArt/></div>
    </header>
    {last && <section className="home-reading">
      <h2><Clock3 size={17}/>Continue reading</h2>
      <Link to={last.path+'?resume=1'}><strong>{last.title}</strong>
        <span>{section ? section.number+' '+section.title : 'Chapter '+last.number}</span><ArrowRight size={18}/></Link>
    </section>}
    {subjects.map(subject => <section key={subject.id}>
      <div className="section-title">
        <h2>Explore volumes</h2><Link className="text-link" to={subjectPath(subject.id)}>All chapters<ArrowRight size={16}/></Link>
      </div>
      <VolumeBrowser subject={subject} currentVolume={last?.volumeId}/>
    </section>)}
    {(recent.length > 0 || saved.length > 0) && <div className="personal-lists">
      {[{ title: 'Recently read', icon: Clock3, list: recent },{ title: 'Bookmarks', icon: Bookmark, list: saved }].map(({title,icon:Icon,list}) =>
        list.length > 0 && <section key={title}><h2><Icon size={18}/>{title}</h2>{list.slice(0,4).map(e=><Link key={e.to} to={e.to}>{e.title}<ChevronRight size={15}/></Link>)}</section>)}
    </div>}
  </div>
}
