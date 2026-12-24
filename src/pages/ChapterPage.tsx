import { use, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUp, BookOpen, Bookmark, Check, ChevronDown, ChevronRight, ClipboardPenLine, Maximize, Minimize, Link2, List, NotebookPen } from 'lucide-react'
import { Lightbox } from 'fumadocs-ui/components/image-zoom'
import { NotFound } from '../app/App'
import { Article } from '../components/content/Article'
import { ChapterAssessment } from '../components/assessment/Assessment'
import { loadJavaFundamentals } from '../components/interactive/java-fundamentals/JavaFundamentals'
import { loadJavaOop } from '../components/interactive/java-oop/JavaOop'
import { loadJavaNextLabs } from '../components/interactive/java-core-next/JavaNextLab'
import { loadJavaAdvancedLabs } from '../components/interactive/java-advanced/JavaAdvancedLab'
import { VolumeArt } from '../components/layout/Illustrations'
import { loadAssessment } from '../content/article-modules'
import { loadArticle } from '../content/articles'
import { availableChapter, chapters, subjectOf, subjectPath } from '../content/library'
import type { Chapter, Mode, Section, SourceReference } from '../content/types'
import { useProgress } from '../progress/context'

const modeLabels = { notes: 'Detailed notes', revision: 'Quick revision', practice: 'Practice & interview' }
const modeIcons = { notes: BookOpen, revision: NotebookPen, practice: ClipboardPenLine }
const technicalDetails = '.chapter-intro > .article details:is(.long-code, .technical-details), .reading-section > .article details:is(.long-code, .technical-details)'
const chapterFolder = (chapter: Chapter) => chapter.intro.split('/').slice(0, -2).join('/')
const notes = new Map<string, ReturnType<typeof prepareNotes>>()
const assessments = new Map<string, ReturnType<typeof loadAssessment>>()
const revisions = new Map<string, ReturnType<typeof loadArticle>>()
const practices = new Map<string, ReturnType<typeof loadArticle>>()
const challenges = new Map<string, ReturnType<typeof loadArticle>>()
const simulationLoaders: Record<string, (chapter: number) => unknown> = {
  'java-fundamentals': () => loadJavaFundamentals(),
  'java-oop': () => loadJavaOop(),
  'java-core-next': loadJavaNextLabs,
  'java-advanced': loadJavaAdvancedLabs,
}

async function prepareNotes(chapter: Chapter) {
  const [content] = await Promise.all([
    Promise.all([loadArticle(chapter.intro), ...chapter.sections.map(section => loadArticle(section.file))]),
    // Resolve the lesson's interactive layout before restoring an anchor or reading offset.
    chapter.simulationSet && simulationLoaders[chapter.simulationSet](chapter.number),
  ])
  return content
}
function prepare(chapter: Chapter, mode: Mode) {
  if (mode === 'notes' && !notes.has(chapter.id)) notes.set(chapter.id, prepareNotes(chapter))
  if (mode === 'practice' && !assessments.has(chapter.id)) assessments.set(chapter.id, loadAssessment(chapterFolder(chapter)))
  if (mode !== 'practice' && chapter.revision && !revisions.has(chapter.id)) revisions.set(chapter.id, loadArticle(chapter.revision))
  if (mode === 'practice' && chapter.practice && !practices.has(chapter.id)) {
    practices.set(chapter.id, Promise.all([
      loadArticle(chapter.practice),
      chapter.simulationSet && simulationLoaders[chapter.simulationSet](chapter.number),
    ]).then(([content]) => content))
  }
  if (mode === 'practice' && chapter.challenges && !challenges.has(chapter.id)) challenges.set(chapter.id, loadArticle(chapter.challenges))
}

function BookmarkButton({ id, kind }: { id: string; kind: 'chapter' | 'section' }) {
  const { data, toggle } = useProgress()
  const saved = data.bookmarks.includes(id)
  return <button type="button" className={`icon-button bookmark-control ${saved ? 'bookmarked' : ''}`} aria-pressed={saved} aria-label={saved ? `Remove ${kind} bookmark` : `Bookmark ${kind}`} title={saved ? 'Remove bookmark' : 'Bookmark'} onClick={() => toggle('bookmarks', id)}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /></button>
}

function useReadingPosition(chapter: Chapter, mode: Mode, hash: string, resume: boolean) {
  const progress = useProgress()
  const progressRef = useRef(progress)
  progressRef.current = progress
  const [active, setActive] = useState('')
  useLayoutEffect(() => {
    const threshold = 134
    const saved = resume && mode === 'notes' ? progressRef.current.data.visits.find(visit => visit.chapterId === chapter.id) : undefined
    const anchor = hash ? hash.slice(1) : saved?.anchor || ''
    const target = anchor ? document.getElementById(anchor) : null
    if (target) {
      if (target instanceof HTMLDetailsElement) target.open = true
      if (!hash && saved) window.scrollTo(0, window.scrollY + target.getBoundingClientRect().top - threshold + saved.offset)
      else target.scrollIntoView({ block: 'start' })
    } else {
      window.scrollTo(0, !hash ? saved?.offset ?? 0 : 0)
    }
    const headings = mode === 'notes' ? chapter.sections : mode === 'practice' ? practiceLinks : [{anchor: 'revision'}]
    const elements = headings.flatMap(section => {
      const node = document.getElementById(section.anchor)
      return node ? [{ anchor: section.anchor, node }] : []
    })
    let lastAnchor = ''
    let lastOffset = -1
    let timer: ReturnType<typeof setTimeout> | undefined
    let loaded = !target
    const update = (force = false) => {
      if (window.location.pathname.replace(/\/$/, '') !== chapter.path) return
      let current: typeof elements[number] | undefined
      for (const element of elements) {
        if (element.node.getBoundingClientRect().top > threshold) break
        current = element
      }
      const next = current?.anchor || ''
      const offset = current ? Math.max(0, Math.round(threshold - current.node.getBoundingClientRect().top)) : Math.max(0, Math.round(window.scrollY))
      setActive(next)
      if (mode === 'notes' && (force || loaded || Math.abs(window.scrollY) > 0) && (next !== lastAnchor || Math.abs(offset - lastOffset) > 3)) {
        loaded = true
        lastAnchor = next
        lastOffset = offset
        progressRef.current.saveVisit({ chapterId: chapter.id, anchor: next, offset, at: Date.now() })
      }
    }
    const onScroll = () => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => update(), 90)
    }
    const flush = () => update(true)
    update(true)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', flush)
    return () => {
      if (timer) clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pagehide', flush)
    }
  }, [chapter, hash, mode, resume])
  return active
}

const practiceLinks = [
  { anchor: 'quiz', title: 'Chapter quiz' },
  { anchor: 'interview', title: 'Interview questions' },
  { anchor: 'challenges', title: 'Predict the output' },
  { anchor: 'assignments', title: 'Practical assignments' },
  { anchor: 'experiments', title: 'Simulations' },
]

function Outline({ chapter, active, mode, compact = false }: { chapter: Chapter; active: string; mode: Mode; compact?: boolean }) {
  const { data } = useProgress()
  const menu = useRef<HTMLDetailsElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const count = chapter.sections.filter(s => data.sections.includes(s.id)).length
  const items: Array<{ anchor: string; title: string; id?: string; number?: string }> = mode === 'practice'
    ? practiceLinks.filter(l => (l.anchor !== 'challenges' || chapter.challenges) && (l.anchor !== 'experiments' || chapter.practice))
    : chapter.sections
  const title = mode === 'revision' ? 'Review sections' : 'On this page'
  useLayoutEffect(() => {
    const target = list.current?.querySelector('.current')
    if (target && list.current) {
      const bounds = list.current.getBoundingClientRect()
      const row = target.getBoundingClientRect()
      if (row.bottom > bounds.bottom || row.top < bounds.top) list.current.scrollTop += row.top - bounds.top - 36
    }
  }, [active])
  useEffect(() => {
    if (!compact) return
    const close = (event: Event) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
    }
  }, [compact])
  const links = <ul ref={list}>
    {mode === 'notes' && <li><Link to={chapter.path} className={!active ? 'current' : undefined}
      aria-current={!active ? 'location' : undefined} onClick={() => {
        if (menu.current) menu.current.open = false
        window.scrollTo(0,0)
      }}>Overview</Link></li>}
    {items.map(item => <li key={item.anchor}>
    <Link to={chapter.path + (mode === 'practice' ? '?mode=practice' : '') + '#'+item.anchor}
      onClick={() => { if (menu.current) menu.current.open = false }}
      className={item.anchor === active ? 'current' : undefined} aria-current={item.anchor === active ? 'location' : undefined}>
      {item.number && <span>{item.id && data.sections.includes(item.id) ? <Check size={14} /> : item.number}</span>}{item.title}
    </Link>
  </li>)}</ul>
  const progress = <div className="outline-progress">
    <progress className="meter" value={count} max={chapter.sections.length} aria-label="Chapter sections completed" />
    <span>{count} / {chapter.sections.length} sections complete</span>
  </div>
  if (compact) return <details className="outline-mobile" ref={menu} onKeyDown={e => {
    if (e.key === 'Escape') { e.preventDefault(); e.currentTarget.open = false; e.currentTarget.querySelector('summary')?.focus() }
  }}>
    <summary className="icon-button" aria-label={title} title={title}><List size={19}/></summary>
    <nav aria-label="Chapter sections">{links}{progress}</nav>
  </details>
  return <aside className="chapter-outline">
    <nav aria-label={title}><h2><List size={16}/>{title}</h2>{links}</nav>
    {progress}
    <button className="back-top" type="button" onClick={() => window.scrollTo(0, 0)}><ArrowUp size={15} /> Back to top</button>
  </aside>
}

function SectionTitle({ section, path }: { section: Section; path: string }) {
  const { data, toggle } = useProgress()
  const done = data.sections.includes(section.id)
  return <header className="reading-section-header"><div><span className="section-number">{section.number}</span><h2>{section.title}</h2></div>
    <div className="section-actions"><Link className="icon-button" to={`${path}#${section.anchor}`} title="Permanent section link" aria-label={`Link to ${section.title}`}><Link2 size={17} /></Link>
      <BookmarkButton id={section.id} kind="section" />
      <button className={`icon-button ${done ? 'done' : ''}`} type="button" aria-pressed={done} onClick={() => toggle('sections', section.id)} title={done ? 'Mark section incomplete' : 'Mark section complete'} aria-label={done ? 'Mark section incomplete' : 'Mark section complete'}><Check size={18} /></button>
    </div>
  </header>
}

function sourceCaption(source: SourceReference, footer = false) {
  const name = source.label ?? source.file
  if (!source.pages) return name
  const [first, last] = source.pages
  const single = first === last && (!footer || source.label)
  return name + (single ? ' · p. ' + first : ' · pp. ' + first + '–' + last)
}

function ChapterBody({ chapter, mode, hash, resume }: { chapter: Chapter; mode: Mode; hash: string; resume: boolean }) {
  prepare(chapter, mode)
  const page = useRef<HTMLDivElement>(null)
  const Contents = use(mode === 'notes' ? notes.get(chapter.id)! : resolvedEmpty)
  const Assessment = use(mode === 'practice' ? assessments.get(chapter.id)! : resolvedEmpty)
  const Revision = use(mode !== 'practice' && chapter.revision ? revisions.get(chapter.id)! : resolvedEmpty)
  const Practice = use(mode === 'practice' && chapter.practice ? practices.get(chapter.id)! : resolvedEmpty)
  const ChallengeContent = use(mode === 'practice' && chapter.challenges ? challenges.get(chapter.id)! : resolvedEmpty)
  const progress = useProgress()
  const active = useReadingPosition(chapter, mode, hash, resume)
  const subject = subjectOf(chapter.subjectId)!
  const volume = subject.volumes.find(entry => entry.id === chapter.volumeId)!
  const done = progress.data.chapters.includes(chapter.id)
  const folder = chapterFolder(chapter)
  const previous = availableChapter(chapter.subjectId, chapter.number - 1)
  const next = availableChapter(chapter.subjectId, chapter.number + 1)
  const upcoming = subject.volumes.flatMap(entry => entry.chapters).find(entry => entry.number === chapter.number + 1)
  // Start the decorative snow once per section, even when opening a deep link.
  useEffect(() => {
    if (!page.current || typeof IntersectionObserver === 'undefined') return
    const sections = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-seen', '')
        sections.unobserve(entry.target)
      }
    })
    page.current.querySelectorAll(':scope > section, :scope > footer').forEach(node => sections.observe(node))
    return () => sections.disconnect()
  }, [])

  const [focused,setFocused] = useState(false)
  const [expanded,setExpanded] = useState(false)
  const restore = useRef<{element: Element; top: number} | null>(null)
  const toggleFocus = () => {
    const element = document.elementFromPoint(window.innerWidth/2,145)
    if (element && window.scrollY > 250) restore.current = { element, top: element.getBoundingClientRect().top }
    setFocused(value => !value)
  }
  useLayoutEffect(() => {
    if (restore.current) {
      window.scrollBy(0, restore.current.element.getBoundingClientRect().top - restore.current.top)
      restore.current = null
    }
  }, [focused])
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && focused && !document.querySelector('dialog[open], [role="dialog"][data-open]') && !event.defaultPrevented) toggleFocus()
    }
    window.addEventListener('keydown',escape)
    return () => window.removeEventListener('keydown',escape)
  }, [focused])
  const volumeIndex = subject.volumes.indexOf(volume)
  return <div className={'chapter-grid'+(focused ? ' focus-mode' : '')}>
    <Outline chapter={chapter} active={active} mode={mode} />
    <div className="chapter-page" ref={page}>
      <header className={'chapter-header tone-'+volumeIndex}>
        <div className="chapter-label">
          <span className="micro">Chapter {String(chapter.number).padStart(2,'0')}</span>
          <ChevronRight size={14} />
          <Link to={subjectPath(subject.id)+'#'+volume.id}>{volume.title}</Link>
          <BookmarkButton id={chapter.id} kind="chapter" />
        </div>
        <div className="chapter-heading"><div><h1>{chapter.title}</h1><p>{chapter.description}</p></div>
          <div className="chapter-illustration"><VolumeArt index={volumeIndex}/></div>
        </div>
      </header>
      <div className="reader-tools">
        <nav className="mode-tabs" aria-label="Learning mode">
          {chapter.modes.map(item => {
            const Icon = modeIcons[item]
            return <Link key={item} aria-label={modeLabels[item]} className={item === mode ? 'current' : undefined} aria-current={item === mode ? 'page' : undefined} to={chapter.path+(item === 'notes' ? '' : '?mode='+item)}>
              <Icon size={16} /><span>{modeLabels[item]}</span><span>{{notes:'Notes',revision:'Revision',practice:'Practice'}[item]}</span>
            </Link>
          })}
        </nav>
        <Outline chapter={chapter} active={active} mode={mode} compact />
        <button type="button" className="icon-button focus-button" title={focused ? 'Exit focus mode' : 'Focus mode'} aria-label={focused ? 'Exit focus mode' : 'Focus mode'} aria-pressed={focused} onClick={toggleFocus}>
          {focused ? <Minimize size={17}/> : <Maximize size={17}/>}
        </button>
      </div>
      {mode === 'notes' && Contents && <>
        <div className="overview">
          <details className="objectives"><summary><ChevronDown size={15}/>Before you start</summary>
            <div><h2>Prerequisites</h2><p>{chapter.prerequisites.join(' ')}</p>
            <h2>Learning objectives</h2><ul>{chapter.objectives.map(objective => <li key={objective}><Check size={15} />{objective}</li>)}</ul></div>
          </details>
          <button type="button" className="expand-technical-details" aria-pressed={expanded} onClick={() => {
            page.current?.querySelectorAll<HTMLDetailsElement>(technicalDetails).forEach(detail => { detail.open = !expanded })
            setExpanded(!expanded)
          }}><span aria-hidden="true"/>Expand all technical details</button>
        </div>
        {!chapter.sourceIntro && <section className="chapter-intro"><Article Content={Contents[0]} folder={folder}/></section>}
        {chapter.sections.map((section, index) => <section className="reading-section" key={section.id} id={section.anchor}>
          <SectionTitle section={section} path={chapter.path} />
          <Article Content={Contents[index + 1]} folder={folder} extra={Revision ? { Revision: () => <Article Content={Revision} folder={folder} /> } : undefined} />
          {section.sources?.length ? <div className="source-page">{section.sources.map(source => sourceCaption(source)).join(' · ')}</div> : section.pages && <div className="source-page">Source PDF · {section.pages[0] === section.pages[1] ? `p. ${section.pages[0]}` : `pp. ${section.pages[0]}–${section.pages[1]}`}</div>}
        </section>)}
      </>}
      {mode === 'revision' && <section className="learning-view" id="revision"><h2>Quick revision</h2>{Revision && <Article Content={Revision} folder={folder} />}</section>}
      {mode === 'practice' && <section className="learning-view"><h2 className="sr-only">Practice and interview</h2>
        {Assessment && <ChapterAssessment chapterId={chapter.id} assessment={Assessment} ChallengeContent={ChallengeContent ?? undefined} />}
        {Practice && <div id="experiments" className="practice-experiments"><Article Content={Practice} folder={folder} /></div>}
      </section>}
      <footer className="chapter-footer">
        {mode !== 'practice' && <Link className="button" to={chapter.path+'?mode=practice'}><ClipboardPenLine size={16}/>Start practice</Link>}
        <button type="button" className={`button ${done ? 'selected' : 'primary'}`} aria-pressed={done} onClick={() => progress.toggle('chapters', chapter.id)}><Check size={17} /> {done ? 'Chapter completed' : 'Mark chapter complete'}</button>
        {chapter.sourceIntro && Contents && <details className="source-notes">
          <summary>About the source notes</summary><Article Content={Contents[0]} folder={folder}/>
        </details>}
        <p>Sources · {[chapter.source, ...(chapter.additionalSources ?? [])].map(source => sourceCaption(source, true)).join('; ')}</p>
        <nav aria-label="Chapter navigation">
          {previous && <Link to={previous.path} className="prev-chapter">
            <span><ArrowLeft size={15}/>Previous chapter</span><strong>{previous.title}</strong>
          </Link>}
          {next ? <Link to={next.path} className="next-chapter">
            <span>Next chapter<ArrowRight size={15}/></span><strong>{next.title}</strong>
          </Link> : upcoming && <Link className="next-chapter" to={subjectPath(subject.id)+'/roadmap#chapter-'+upcoming.number}>
            <span>Upcoming<ArrowRight size={15}/></span><strong>{upcoming.title}</strong>
          </Link>}
        </nav>
      </footer>
    </div>
  </div>
}

const resolvedEmpty = Promise.resolve(null)

export default function ChapterPage() {
  const { pathname, hash } = useLocation()
  const [search] = useSearchParams()
  const chapter = chapters.find(entry => entry.path === pathname.replace(/\/$/, ''))
  const requested = search.get('mode') as Mode
  const mode = chapter?.modes.includes(requested) ? requested : 'notes'
  const fragment = hash.slice(1)
  if (chapter && mode === 'notes' && (practiceLinks.some(link => link.anchor === fragment) || /^(quiz|assignment|interview|challenge)-/.test(fragment))) {
    return <Navigate replace to={chapter.path+'?mode=practice'+hash}/>
  }
  return chapter ? <Lightbox key={chapter.id+'-'+mode}><ChapterBody chapter={chapter} mode={mode} hash={hash} resume={search.get('resume') === '1'} /></Lightbox> : <NotFound />
}
