import { use, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowUp, BookOpen, Bookmark, Check, ChevronDown, ChevronRight, ClipboardPenLine, Clock3, Hash, Link2, List, NotebookPen } from 'lucide-react'
import { NotFound } from '../app/App'
import { Article } from '../components/content/Article'
import { ChapterAssessment } from '../components/assessment/Assessment'
import { loadJavaFundamentals } from '../components/interactive/java-fundamentals/JavaFundamentals'
import { loadJavaOop } from '../components/interactive/java-oop/JavaOop'
import { loadJavaNextLabs } from '../components/interactive/java-core-next/JavaNextLab'
import { loadJavaAdvancedLabs } from '../components/interactive/java-advanced/JavaAdvancedLab'
import { Breadcrumbs } from '../components/layout/Layout'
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
  if (mode !== 'revision' && !assessments.has(chapter.id)) assessments.set(chapter.id, loadAssessment(chapterFolder(chapter)))
  if (mode !== 'practice' && chapter.revision && !revisions.has(chapter.id)) revisions.set(chapter.id, loadArticle(chapter.revision))
  if (mode === 'practice' && chapter.practice && !practices.has(chapter.id)) {
    practices.set(chapter.id, Promise.all([
      loadArticle(chapter.practice),
      chapter.simulationSet && simulationLoaders[chapter.simulationSet](chapter.number),
    ]).then(([content]) => content))
  }
  if (mode !== 'revision' && chapter.challenges && !challenges.has(chapter.id)) challenges.set(chapter.id, loadArticle(chapter.challenges))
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
    if (mode !== 'notes') return
    const elements = chapter.sections.flatMap(section => {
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
      if ((force || loaded || Math.abs(window.scrollY) > 0) && (next !== lastAnchor || Math.abs(offset - lastOffset) > 3)) {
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

function Outline({ chapter, active, mode, compact = false }: { chapter: Chapter; active: string; mode: Mode; compact?: boolean }) {
  const { data } = useProgress()
  const items = mode === 'notes' ? chapter.sections.map(section => ({ id: section.id, anchor: section.anchor, title: `${section.number} ${section.title}` })) :
    mode === 'practice' ? [{ id: 'quiz', anchor: 'quiz', title: 'Chapter quiz' }, { id: 'interview', anchor: 'interview', title: 'Interview questions' }, ...(chapter.challenges ? [{ id: 'challenges', anchor: 'challenges', title: 'Predict the output' }] : []), { id: 'assignments', anchor: 'assignments', title: 'Practical assignments' }, { id: 'experiments', anchor: 'experiments', title: 'Simulations' }] :
      [{ id: 'revision', anchor: 'revision', title: 'Mental model and cheat sheet' }]
  const links = <ul>{items.map(item => <li key={item.id}>
    <Link to={`${chapter.path}${mode === 'notes' ? '' : `?mode=${mode}`}#${item.anchor}`} className={item.anchor === active ? 'current' : undefined} aria-current={item.anchor === active ? 'location' : undefined}>
      {data.sections.includes(item.id) && <Check size={13} />}{item.title}</Link>
  </li>)}</ul>
  if (compact) return <details className="outline-mobile"><summary><List size={17} /> On this page<ChevronDown size={16} /></summary><nav aria-label="Chapter sections">{links}</nav></details>
  return <aside className="chapter-outline"><div><nav aria-label="On this page"><h2><List size={16} /> On this page</h2>{links}</nav>
      <div className="outline-actions"><BookmarkButton id={chapter.id} kind="chapter" />
        <Link to={`${chapter.path}?mode=revision`}>Revision</Link><Link to={`${chapter.path}?mode=practice#assignments`}>Exercises</Link></div>
      <button className="back-top" type="button" onClick={() => window.scrollTo(0, 0)}><ArrowUp size={15} /> Back to top</button></div>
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
  const Assessment = use(mode !== 'revision' ? assessments.get(chapter.id)! : resolvedEmpty)
  const Revision = use(mode !== 'practice' && chapter.revision ? revisions.get(chapter.id)! : resolvedEmpty)
  const Practice = use(mode === 'practice' && chapter.practice ? practices.get(chapter.id)! : resolvedEmpty)
  const ChallengeContent = use(mode !== 'revision' && chapter.challenges ? challenges.get(chapter.id)! : resolvedEmpty)
  const progress = useProgress()
  const active = useReadingPosition(chapter, mode, hash, resume)
  const subject = subjectOf(chapter.subjectId)!
  const volume = subject.volumes.find(entry => entry.id === chapter.volumeId)!
  const sectionsDone = chapter.sections.filter(section => progress.data.sections.includes(section.id)).length
  const done = progress.data.chapters.includes(chapter.id)
  const folder = chapterFolder(chapter)
  const previous = availableChapter(chapter.subjectId, chapter.number - 1)
  const next = availableChapter(chapter.subjectId, chapter.number + 1)
  const upcoming = subject.volumes.flatMap(entry => entry.chapters).find(entry => entry.number === chapter.number + 1)
  return <div className="chapter-grid">
    <Outline chapter={chapter} active={active} mode={mode} />
    <div className="chapter-page" ref={page}>
      <Breadcrumbs items={[{ label: 'Library', to: '/library' }, { label: subject.name, to: subjectPath(subject.id) }, { label: volume.title, to: `${subjectPath(subject.id)}/roadmap#${volume.id}` }, { label: `Chapter ${chapter.number}` }]} />
      <header className="chapter-header">
        <div className="chapter-label"><span className="eyebrow"><BookOpen size={15} /> Chapter {String(chapter.number).padStart(2, '0')}</span><BookmarkButton id={chapter.id} kind="chapter" /></div>
        <h1>{chapter.title}</h1>
        <p>{chapter.description}</p>
        <div className="chapter-meta"><span><List size={15} /> {chapter.sections.length} sections</span><span><Clock3 size={15} /> Study at your own pace</span><span><Hash size={14} /> {chapter.tags[0]}</span></div>
        <div className="chapter-progress"><progress className="meter" value={sectionsDone} max={chapter.sections.length} aria-label="Chapter sections completed" /><span>{sectionsDone}/{chapter.sections.length} sections complete</span></div>
      </header>
      <nav className="mode-tabs" aria-label="Learning mode">
        {chapter.modes.map(item => {
          const Icon = modeIcons[item]
          return <Link key={item} className={item === mode ? 'current' : undefined} aria-current={item === mode ? 'page' : undefined} to={`${chapter.path}${item === 'notes' ? '' : `?mode=${item}`}`}><Icon size={16} />{modeLabels[item]}</Link>
        })}
      </nav>
      <Outline chapter={chapter} active={active} mode={mode} compact />
      {mode === 'notes' && Contents && <>
        <button type="button" className="button secondary expand-technical-details" onClick={() => {
          page.current?.querySelectorAll<HTMLDetailsElement>(technicalDetails).forEach(detail => { detail.open = true })
        }}>Expand all technical details</button>
        <section className="chapter-intro"><div className="prerequisites"><strong>Prerequisites</strong><span>{chapter.prerequisites.join(' ')}</span></div>
          <div className="learning-objectives"><h2>Learning objectives</h2><ul>{chapter.objectives.map(objective => <li key={objective}><Check size={15} />{objective}</li>)}</ul></div>
          <Article Content={Contents[0]} folder={folder} />
        </section>
        {chapter.sections.map((section, index) => <section className="reading-section" key={section.id} id={section.anchor}>
          <SectionTitle section={section} path={chapter.path} />
          <Article Content={Contents[index + 1]} folder={folder} extra={Revision ? { Revision: () => <Article Content={Revision} folder={folder} /> } : undefined} />
          {index === chapter.sections.length - 1 && Assessment && <ChapterAssessment chapterId={chapter.id} assessment={Assessment} ChallengeContent={ChallengeContent ?? undefined} />}
          {section.sources?.length ? <div className="source-page">{section.sources.map(source => sourceCaption(source)).join(' · ')}</div> : section.pages && <div className="source-page">Source PDF · {section.pages[0] === section.pages[1] ? `p. ${section.pages[0]}` : `pp. ${section.pages[0]}–${section.pages[1]}`}</div>}
        </section>)}
      </>}
      {mode === 'revision' && <section className="learning-view" id="revision"><h2>Quick revision</h2>{Revision && <Article Content={Revision} folder={folder} />}</section>}
      {mode === 'practice' && <section className="learning-view"><h2>Practice and interview</h2>
        {Assessment && <ChapterAssessment chapterId={chapter.id} assessment={Assessment} ChallengeContent={ChallengeContent ?? undefined} />}
        {Practice && <div id="experiments" className="practice-experiments"><Article Content={Practice} folder={folder} /></div>}
      </section>}
      <footer className="chapter-footer">
        <button type="button" className={`button ${done ? 'selected' : 'primary'}`} aria-pressed={done} onClick={() => progress.toggle('chapters', chapter.id)}><Check size={17} /> {done ? 'Chapter completed' : 'Mark chapter complete'}</button>
        <p>Sources · {[chapter.source, ...(chapter.additionalSources ?? [])].map(source => sourceCaption(source, true)).join('; ')}</p>
        <nav aria-label="Chapter navigation">{previous && <Link className="button" to={previous.path}>Previous chapter</Link>}
          {next ? <Link className="button" to={next.path}>Next · {next.title}<ChevronRight size={16} /></Link> : upcoming && <Link className="button" to={`${subjectPath(subject.id)}/roadmap#chapter-${upcoming.number}`}>Upcoming · {upcoming.title}<ChevronRight size={16} /></Link>}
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
  return chapter ? <ChapterBody key={`${chapter.id}-${mode}`} chapter={chapter} mode={mode} hash={hash} resume={search.get('resume') === '1'} /> : <NotFound />
}
