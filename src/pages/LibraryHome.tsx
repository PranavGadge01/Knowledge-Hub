import { useContext, useState } from 'react'
import { ArrowUp, ChartNoAxesColumn, ArrowRight, BookOpen, Bookmark, Check, ChevronDown, ChevronRight, Clock3, Map } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from 'fumadocs-ui/components/tabs'
import { Link } from 'react-router-dom'

import { chapters, chapterOf, sectionHref, sectionsCount, subjectPath, subjects, topicProgress } from '../content/library'
import type { Subject } from '../content/types'
import { useProgress } from '../progress/context'
import { VolumeArt } from '../components/layout/Illustrations'

import { JavaTrace } from '../components/home/JavaTrace'
import { MotionPaused } from '../components/home/motion'
import { CinematicIntro } from '../components/home/CinematicIntro'
import { Wordmark } from '../components/layout/Brand'

const summaries = [
  'Language fundamentals, objects, collections and concurrency.',
  'JDBC, servlets, JSP and persistence with Hibernate.',
  'Dependency injection, Maven and Spring Boot.',
  'REST APIs, data access, testing and security.',
  'Split a course app into services, trace a booking and recover from failures without reserving the same seat twice.',
  'Deploy and operate a complete application.',
]

export function LibraryViews({selected,path}:{selected:'volumes'|'chapters';path:string}){
  return <nav className="library-views" aria-label="Browse library">
    <Link to="/library" aria-current={selected==='volumes'?'page':undefined}>Volumes</Link>
    <Link to={path} aria-current={selected==='chapters'?'page':undefined}>Chapters</Link>
  </nav>
}

function VolumeShelf({ subject }: { subject: Subject }) {
  const { data } = useProgress()
  const completed = new Set(data.sections)
  const root = subjectPath(subject.id)
  return <div className="volume-shelf">{subject.volumes.map((volume, i) => {
    const available = chapters.filter(c => c.subjectId === subject.id && c.volumeId === volume.id)
    const {count,total} = topicProgress(available, completed)
    return <Link key={volume.id} to={root+(available.length ? '#'+volume.id : '/roadmap#'+volume.id)} className={'volume-cover tone-'+i}>
      <div className="cover-art"><span className="micro">Vol. {String(i+1).padStart(2,'0')}</span><VolumeArt index={i}/></div>
      <div className="cover-info">
        <h3>{volume.title}</h3>
        <p>{subject.id==='java' ? summaries[i] : volume.description}</p>
        <div>{available.length ? available.length + (available.length===1 ? ' chapter' : ' chapters') : 'Upcoming'}
          {!!available.length && <span>{count} / {total} topics complete</span>}
        </div>
        {total>0&&<progress className="meter" max={total} value={count} aria-label={volume.title+' topics complete'}/>}
      </div>
      <span className="catalog-action">{available.length?<><small>{available.filter(c=>data.chapters.includes(c.id)).length} / {available.length} chapters complete</small>Open volume</>:'View plan'}<ArrowRight size={16}/></span>
    </Link>
  })}</div>
}

function VolumeBrowser({ subject, currentVolume }: { subject: Subject; currentVolume?: string }) {
  const volumes = subject.volumes.map((v, index) => ({
    ...v, index,
    entries: chapters.filter(chapter => chapter.subjectId === subject.id && chapter.volumeId === v.id),
  })).filter(v => v.entries.length)
  if (!volumes.length) return null
  const start = volumes.find(v => v.id === currentVolume) ?? volumes[0]
  return <Tabs defaultValue={start.id} className="explorer">
    <TabsList className="volumes" aria-label="Available volumes" activateOnFocus>
      {volumes.map(v => <TabsTrigger className={'vol tone-'+v.index} key={v.id} value={v.id}>
        <VolumeArt index={v.index}/>
        <span className="volume-caption">
          <small>Volume {String(v.index+1).padStart(2,'0')}</small>
          <strong>{({
            'spring-framework-and-boot': 'Spring Boot',
            'professional-backend-development': 'Backend',
            'microservices-and-distributed-systems': 'Microservices',
          } as Record<string,string>)[v.id] ?? v.title}</strong>
          <em>{v.entries.length} {v.entries.length === 1 ? 'chapter' : 'chapters'}</em>
        </span>
      </TabsTrigger>)}
    </TabsList>
    {volumes.map(v => <TabsContent className={'volume-panel tone-'+v.index} key={v.id} value={v.id}>
      <div className="volume-summary">
        <h3>{v.title}</h3>
        <p>{v.index===2?'Wire a Java application, trace Spring Boot startup and test logging through an AOP proxy.':summaries[v.index]}</p>
        <LandingProgress entries={v.entries} volume={v.id} />
        <Link className="volume-overview" to={subjectPath(subject.id)+'#'+v.id}>Volume overview<ArrowRight size={15}/></Link>
      </div>
      <div className="volume-contents">
        <LandingChapters entries={v.entries}/>
        {v.chapters.length > v.entries.length && <Link className="upcoming-chapters" to={subjectPath(subject.id)+'/roadmap#'+v.id}>
          <Map size={16}/>View {v.chapters.length-v.entries.length} upcoming chapters on the roadmap<ChevronRight size={15}/>
        </Link>}
      </div>
    </TabsContent>)}
  </Tabs>
}

function LandingChapters({entries}:{entries:typeof chapters}) {
  const {data}=useProgress()
  const [expanded, setExpanded]=useState<string>()
  return <ol className="chapter-path">
    {entries.map(chapter=>{
      const complete=data.chapters.includes(chapter.id)
      const count=chapter.sections.filter(s=>data.sections.includes(s.id)).length
      const visit=data.visits.find(item=>item.chapterId===chapter.id)
      const open=expanded===chapter.id
      const panel='preview-'+chapter.id
      return <li key={chapter.id} data-open={open} data-complete={complete} onKeyDown={event=>{
        if(open && event.key==='Escape'){
          setExpanded(undefined)
          event.currentTarget.querySelector('button')?.focus()
        }
      }}>
        <div className="chapter-line">
          <Link className="chapter-row" to={visit?chapter.path+'?resume=1':chapter.path}>
            <span className="index-number">
              {complete?<Check size={16} aria-label="Complete"/>:String(chapter.number).padStart(2,'0')}
            </span>
            <span>{chapter.title}</span>
            {visit&&<span className="row-resume">Resume<ArrowRight size={14}/></span>}
            {count>0 && !complete && <i className="chapter-fill" style={{width:100*count/chapter.sections.length+'%'}}/>}
          </Link>
          <button className="peek" type="button" aria-expanded={open} aria-controls={panel}
            onClick={()=>setExpanded(open?undefined:chapter.id)}>
            <span>{count>0?count+' / ':''}{chapter.sections.length} topics</span>
            <span className="sr-only"> in Chapter {chapter.number}</span><ChevronDown size={16} aria-hidden="true"/>
          </button>
        </div>
        <div id={panel} hidden={!open} className="chapter-preview">
          {open&&chapter.sections.map(topic=><Link key={topic.id} to={sectionHref(chapter,topic.anchor)}>
            <span>{topic.number}</span>
            <span>{topic.title}</span>
            {topic.anchor===visit?.anchor&&<em>Last read</em>}
            {data.bookmarks.includes(topic.id)&&<Bookmark size={14} aria-label="Bookmarked"/>}
            {data.sections.includes(topic.id)&&<Check size={15} aria-label="Complete"/>}
          </Link>)}
        </div>
      </li>
    })}
  </ol>
}

function LandingProgress({entries,volume}:{entries:typeof chapters;volume:string}) {
  const {data}=useProgress()
  const {count,total}=topicProgress(entries,new Set(data.sections))
  const started=data.visits.find(item=>entries.some(c=>c.id===item.chapterId))
  const recent=entries.find(c=>c.id===started?.chapterId)
  const lastTopic=recent?.sections.find(s=>s.anchor===started?.anchor)
  const unfinished=entries.flatMap(chapter=>chapter.sections.map(topic=>({chapter,topic})))
    .filter(({topic})=>!data.sections.includes(topic.id))
  const resume=recent&&lastTopic&&!data.sections.includes(lastTopic.id)
  const candidate=unfinished.find(row=>row.chapter===recent)??unfinished[0]
  const chapter=resume?recent:candidate?.chapter??recent??entries[0]
  const next=resume?lastTopic:candidate?.topic??chapter.sections[0]
  const link=resume?chapter.path+'?resume=1':candidate?chapter.path+'#'+next.anchor:chapter.path+'?mode=revision'
  return <div className="volume-entry">
    <Link to={link}>
      <small>{resume?'Last read':!candidate?'Review':count?'Up next':'First topic'}</small>
      <strong>{candidate?next.number+' '+next.title:chapter.title}</strong><ArrowRight size={17}/>
    </Link>
    <Link to={'/progress#progress-'+volume}>
      <span><ChartNoAxesColumn size={15}/>{count} of {total} topics complete</span>
      <progress className="meter" max={total} value={count} aria-label="Volume progress"/>
    </Link>
  </div>
}

export function LibraryHome({ catalog = false }: { catalog?: boolean }) {
  const { data } = useProgress()
  const paused = useContext(MotionPaused)
  if (catalog) return <div className="page catalog-page">
    <header className="subpage-intro"><h1>The library</h1><p>Open a volume to find a chapter, or follow the roadmap from the beginning.</p></header>
    {subjects.map(subject => <section key={subject.id}>
      <div className="section-title">
        <h2>{subject.name}</h2>
        <Link className="text-link" to={subjectPath(subject.id)}>Explore {subject.shortName}<ArrowRight size={16}/></Link>
      </div>
      <LibraryViews selected="volumes" path={subjectPath(subject.id)}/>
      <VolumeShelf subject={subject}/>
      <div className="catalog-actions">
        <Link to={subjectPath(subject.id)+'/roadmap'}><Map size={18}/>Handbook roadmap<ChevronRight className="push" size={16}/></Link>
        <Link to={subjectPath(subject.id)+'/handbook-guide'}><BookOpen size={18}/>Handbook guide<ChevronRight className="push" size={16}/></Link>
      </div>
    </section>)}
  </div>

  const visit = data.visits.find(v=>chapterOf(v.chapterId)?.sections.some(s=>!v.anchor||s.anchor===v.anchor))
  const last = visit && chapterOf(visit.chapterId)
  const started=chapters.some(c=>data.chapters.includes(c.id)||c.sections.some(s=>data.sections.includes(s.id)))
  const next=chapters.find(c=>!data.chapters.includes(c.id)&&c.sections.some(s=>!data.sections.includes(s.id)))
  const current=last||next||chapters.find(c=>!data.chapters.includes(c.id))||chapters[0]
  const review=chapters.every(c=>data.chapters.includes(c.id))
  const nextSection=current.sections.find(s=>!data.sections.includes(s.id))
  const target=review?current.path+'?mode=revision':last?current.path+'?resume=1':started&&nextSection?current.path+'#'+nextSection.anchor:current.path
  const section = last?.sections.find(item => item.anchor === visit?.anchor)
  const recent = data.visits.slice(1,5).flatMap(item => {
    const chapter = chapterOf(item.chapterId)
    return chapter ? [{ title: chapter.title, to: chapter.path+'?resume=1' }] : []
  })
  const saved = chapters.flatMap(c => [
    ...(data.bookmarks.includes(c.id) ? [{ title: c.title, to: c.path }] : []),
    ...c.sections.filter(s => data.bookmarks.includes(s.id)).map(s => ({ title: s.title, to: c.path+'#'+s.anchor })),
  ])
  return <div id="home" className={paused?'still':undefined} tabIndex={-1}>
    <CinematicIntro target={target}
      action={review?'Quick revision':last?'Resume chapter':started?'Continue learning':'Start learning'}
      title={last||started||review?current.title:undefined}
      detail={last?section:nextSection}/>
    <section id="library" className="shell" tabIndex={-1}>
      <div className="libtitle">
        <h2>Explore volumes</h2>
        <p>{new Set(chapters.map(c=>c.volumeId)).size} volumes <span>/</span> {chapters.length} chapters <span>/</span> {sectionsCount} sections</p>
      </div>
      {subjects.map(subject=><VolumeBrowser key={subject.id} subject={subject} currentVolume={current.volumeId}/>)}
      <div className="browse-more">
        <Link to="/library">Full library<ChevronRight size={16}/></Link>
        <Link to={subjectPath(current.subjectId)}>All chapters<ArrowRight size={16}/></Link>
      </div>
    {(recent.length > 0 || saved.length > 0) && <div className="personal-lists">
      {[{ title: 'Recently read', icon: Clock3, list: recent },{ title: 'Bookmarks', icon: Bookmark, list: saved }].map(({title,icon:Icon,list}) =>
        list.length > 0 && <section key={title}><h2><Icon size={18}/>{title}</h2>{list.slice(0,4).map(e=><Link key={e.to} to={e.to}>{e.title}<ChevronRight size={15}/></Link>)}</section>)}
    </div>}
    </section>
    <JavaTrace />
    <footer className="landing-footer">
      <div className="shell">
        <Wordmark/>
        <Link to="/progress"><ChartNoAxesColumn size={16}/>Learning progress</Link>
        <Link to={subjectPath(current.subjectId)+'/handbook-guide'}><BookOpen size={16}/>Handbook guide</Link>
        <a href="#home">Back to top <ArrowUp size={15}/></a>
      </div>
    </footer>
  </div>
}
