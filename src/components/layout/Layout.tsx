import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, BookOpen, Bookmark, ChartNoAxesColumn, Check, ChevronDown, ChevronRight, Braces, Database, Leaf, Map, Menu, Moon, PanelLeftClose, PanelLeftOpen, Search, Sun, X } from 'lucide-react'
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion'
import { Wordmark } from './Brand'
import { chapters, subjectOf, subjectPath, subjects } from '../../content/library'
import { useProgress } from '../../progress/context'

const SearchDialog = lazy(() => import('../search/SearchDialog'))

function CourseIndex({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()
  const { data } = useProgress()
  const subject = subjectOf(pathname.split('/')[2]) ?? subjects[0]
  const volumeId = pathname.split('/')[3] || subject.volumes[0].id
  const root = subjectPath(subject.id)
  const ref = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const current = ref.current?.querySelector<HTMLElement>('[aria-current="page"]')
    const scroll = ref.current
    if (scroll && current) {
      const relative = current.getBoundingClientRect().top - scroll.getBoundingClientRect().top
      if (relative < 0 || relative > scroll.clientHeight - 55) scroll.scrollTop += relative - scroll.clientHeight / 3
    }
  }, [pathname])
  return <nav className="course-index" aria-label="Chapter library" ref={ref}>
    <Link to={root} className="course-name" onClick={onNavigate}><BookOpen size={17}/>{subject.name}<ArrowRight size={15} className="push"/></Link>
    <Accordions key={volumeId} className="course-groups" multiple defaultValue={[volumeId]}>
    {subject.volumes.map((volume,i) => {
      const entries = chapters.filter(item => item.subjectId === subject.id && item.volumeId === volume.id)
      if (!entries.length) return null
      const Icon = [Braces, Database, Leaf][i] ?? BookOpen
      return <Accordion key={volume.id} value={volume.id} className={'course-group tone-'+i}
        title={<><Icon size={16} className="volume-symbol"/><span>{volume.title}</span></>}>
        <div className="course-lessons">
        {entries.map(chapter => <NavLink key={chapter.id} to={chapter.path} onClick={onNavigate}>
          <span>{data.chapters.includes(chapter.id) ? <Check size={15}/> : String(chapter.number).padStart(2, '0')}</span>{chapter.title}
        </NavLink>)}
        {entries.length < volume.chapters.length && <Link className="upcoming-link" to={root + '/roadmap#' + volume.id} onClick={onNavigate}>{volume.chapters.length-entries.length} upcoming in Vol. {i+1}<ChevronRight size={13}/></Link>}
        </div>
      </Accordion>
    })}
    </Accordions>
    <div className="course-tools">
      <Link to={root+'/roadmap'} onClick={onNavigate}><Map size={16}/>Full roadmap</Link>
      <Link to={root+'/handbook-guide'} onClick={onNavigate}><BookOpen size={16}/>Handbook guide</Link>
    </div>
  </nav>
}

export function Layout({ children }: { children: ReactNode }) {
  const [compact, setCompact] = useState(false)
  const [search, setSearch] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const drawerRef = useRef<HTMLDialogElement>(null)
  const { pathname, hash } = useLocation()
  const { data, setTheme } = useProgress()
  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = previous }
  }, [])
  const [effectiveDark, setEffectiveDark] = useState(() => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark')
  useEffect(() => {
    const observer = new MutationObserver(() => setEffectiveDark(document.documentElement.dataset.theme === 'dark'))
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setDrawer(false)
        setSearch(previous => !previous)
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])
  useEffect(() => {
    const dialog = drawerRef.current
    if (drawer && dialog && !dialog.open) dialog.showModal()
    if (!drawer && dialog?.open) dialog.close()
  }, [drawer])
  useLayoutEffect(() => {
    if (!chapters.some(chapter => chapter.path === pathname) && !hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
  const nextTheme = (data.theme === 'system' ? effectiveDark : data.theme === 'dark') ? 'light' : 'dark'

  const reading = chapters.some(chapter => chapter.path === pathname.replace(/\/$/, ''))
  const root = subjectPath(subjectOf(pathname.split('/')[2])?.id ?? subjects[0].id)
  const close = () => setDrawer(false)
  const menu = <>
    <NavLink to="/" end onClick={close}>Home</NavLink>
    <NavLink to="/library" className={() => pathname.startsWith('/library') && !pathname.endsWith('/roadmap') ? 'active' : ''} onClick={close}>Library</NavLink>
    <NavLink to={root+'/roadmap'} onClick={close}>Roadmap</NavLink>
  </>
  return <div className={'app-shell' + (reading ? ' reading' : '') + (compact ? ' rail-collapsed' : '')}>
    <div className="snowfall" aria-hidden="true" />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="topbar">
      <div className="topbar-inner">
        <button type="button" className="icon-button mobile-nav" aria-label="Open navigation" onClick={() => setDrawer(true)}><Menu size={21}/></button>
        <Wordmark />
        <nav className="primary-nav" aria-label="Main navigation">{menu}</nav>
        <button type="button" className="global-search" onClick={() => setSearch(true)} aria-label="Search the library"><Search size={17}/><span>Search notes</span><kbd>{mac ? '⌘' : 'Ctrl'} K</kbd></button>
        <nav className="top-links" aria-label="Quick links">
          <NavLink to="/bookmarks" className="icon-button" title="Bookmarks" aria-label="Bookmarks"><Bookmark size={19}/></NavLink>
          <NavLink to="/progress" className="icon-button" title="Learning progress" aria-label="Learning progress"><ChartNoAxesColumn size={20}/></NavLink>
          <button type="button" className="icon-button" title={'Switch to '+nextTheme+' theme'} aria-label={'Switch to '+nextTheme+' theme'} onClick={() => setTheme(nextTheme)}>
            {effectiveDark ? <Sun size={19}/> : <Moon size={18}/>}
          </button>
        </nav>
      </div>
    </header>
    <dialog className="mobile-drawer" ref={drawerRef} onClose={close} aria-label="Library menu"
      onClick={e => { if (e.target === e.currentTarget) close() }}>
      <div className="drawer-inner" onClick={event => { if ((event.target as Element).closest('a')) close() }}>
        <div className="drawer-header"><Wordmark/><button className="icon-button" type="button" onClick={close} aria-label="Close navigation"><X size={20}/></button></div>
        <nav className="drawer-nav" aria-label="Library navigation">{menu}
          <NavLink to="/bookmarks">Bookmarks</NavLink>
          <NavLink to="/progress">Learning progress</NavLink>
        </nav>
        <CourseIndex onNavigate={close}/>
      </div>
    </dialog>
    <div className="workspace">
      {reading && <aside className="sidebar">
        <button type="button" className="icon-button rail-toggle" onClick={() => setCompact(!compact)} aria-label={compact ? 'Expand sidebar' : 'Collapse sidebar'} title={compact ? 'Expand sidebar' : 'Collapse sidebar'}>
          {compact ? <PanelLeftOpen size={17}/> : <PanelLeftClose size={17}/>}
        </button>
        {!compact && <CourseIndex/>}
      </aside>}
      <main id="main-content" tabIndex={-1}>{children}</main>
    </div>
    {!reading && <footer className="site-footer"><Wordmark/><Link to={root+'/handbook-guide'}>Handbook guide</Link><Link to="/progress">Learning progress</Link><Link to="/bookmarks">Bookmarks</Link></footer>}
    {search && <Suspense fallback={<div className="search-loading" role="status">Loading search…</div>}><SearchDialog close={() => setSearch(false)} /></Suspense>}
  </div>
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return <nav aria-label="Breadcrumb" className="breadcrumbs"><Link to="/">Home</Link>{items.map((item, index) => <span key={index}>
    <ChevronRight size={13} aria-hidden="true" />{item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
  </span>)}</nav>
}

export function DisclosureChevron() { return <ChevronDown size={16} aria-hidden="true" /> }
