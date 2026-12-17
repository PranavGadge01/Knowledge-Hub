import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BookOpen, Bookmark, ChevronDown, ChevronRight, CircleCheck, Coffee, House, LibraryBig, ListChecks, Menu, Moon, PanelLeftClose, PanelLeftOpen, Search, Sun, X } from 'lucide-react'
import { site } from '../../app/config'
import { availableChapter, chapters, subjectOf, subjectPath, subjects } from '../../content/library'
import { useProgress } from '../../progress/context'

const SearchDialog = lazy(() => import('../search/SearchDialog'))

function Sidebar({ onNavigate }: { onNavigate: () => void }) {
  const { pathname } = useLocation()
  const { data } = useProgress()
  const subject = subjectOf(pathname.split('/')[2]) ?? subjects[0]
  const volumeId = pathname.split('/')[3] || subject?.volumes[0]?.id
  return <nav aria-label="Library navigation" className="sidebar-content">
    <div className="nav-group">
      <NavLink end to="/" onClick={onNavigate}><House /> Home</NavLink>
      <NavLink end to="/library" onClick={onNavigate}><LibraryBig /> Library</NavLink>
      <NavLink to="/bookmarks" onClick={onNavigate}><Bookmark /> Bookmarks</NavLink>
      <NavLink to="/progress" onClick={onNavigate}><ListChecks /> Learning progress</NavLink>
    </div>
    {subject && <>
      <div className="nav-caption">Subjects</div>
      {subjects.length > 1 && <label className="subject-picker">Select subject<select value={subject.id} onChange={event => location.assign(subjectPath(event.target.value))}>
        {subjects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </select></label>}
      <NavLink className="subject-link" end to={subjectPath(subject.id)} onClick={onNavigate}>
        <span className="subject-mark"><Coffee size={17} /></span>
        <span>{subject.name}<small>{subject.volumes.length} volumes</small></span>
        <ChevronRight className="push" size={16} />
      </NavLink>
      <div className="nav-group compact">
        <NavLink to={`${subjectPath(subject.id)}/handbook-guide`} onClick={onNavigate}>Handbook guide</NavLink>
        <NavLink to={`${subjectPath(subject.id)}/roadmap`} onClick={onNavigate}>Full roadmap</NavLink>
      </div>
      <div className="nav-caption volume-caption">Volumes</div>
      <div className="volume-navigation" key={subject.id}>
        {subject.volumes.map((volume, i) => <details key={volume.id} open={volume.id === volumeId || undefined}>
          <summary><span className="volume-number">{String(i + 1).padStart(2, '0')}</span><span>{volume.title}</span><ChevronRight size={13} className="volume-chevron" /></summary>
          <ul>{volume.chapters.map(entry => {
            const chapter = availableChapter(subject.id, entry.number)
            const done = chapter && data.chapters.includes(chapter.id)
            return <li key={entry.number}>{chapter ?
              <NavLink to={chapter.path} onClick={onNavigate} title={done ? 'Completed' : 'Available'}>{done ? <CircleCheck size={13} /> : <i className="available-dot" />}{chapter.title}</NavLink> :
              <Link to={`${subjectPath(subject.id)}/roadmap#chapter-${entry.number}`} onClick={onNavigate} title="Upcoming"><i className="planned-dot" />{entry.title}</Link>}</li>
          })}</ul>
        </details>)}
      </div>
    </>}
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
  return <div className={`app-shell ${compact ? 'rail-collapsed' : ''}`}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="topbar">
      <div className="brand-area">
        <button type="button" className="icon-button mobile-nav" aria-label="Open navigation" onClick={() => setDrawer(true)}><Menu size={21} /></button>
        <Link to="/" className="brand"><span className="brand-icon"><BookOpen size={18} /></span><span>{site.name}</span></Link>
        <button type="button" className="icon-button rail-toggle" onClick={() => setCompact(!compact)} aria-label={compact ? 'Expand sidebar' : 'Collapse sidebar'} title={compact ? 'Expand sidebar' : 'Collapse sidebar'}>
          {compact ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
        </button>
      </div>
      <button type="button" className="global-search" onClick={() => setSearch(true)}><Search size={18} /><span>Search the library</span><kbd>{mac ? '⌘' : 'Ctrl'} K</kbd></button>
      <nav className="top-links" aria-label="Quick links">
        <NavLink to="/library">Library</NavLink>
        <NavLink to="/bookmarks" title="Bookmarks" aria-label="Bookmarks"><Bookmark size={18} /></NavLink>
        <NavLink to="/progress" title="Learning progress" aria-label="Learning progress"><ListChecks size={19} /></NavLink>
        <span className="top-divider" />
        <button type="button" className="icon-button" title={`Switch to ${nextTheme} theme`} aria-label={`Switch to ${nextTheme} theme`} onClick={() => setTheme(nextTheme)}>
          {effectiveDark ? <Sun size={19} /> : <Moon size={18} />}
        </button>
      </nav>
    </header>
    {!compact && <aside className="sidebar"><Sidebar onNavigate={() => undefined} /><div className="sidebar-footer"><span className="available-dot" />Progress saved in this browser</div></aside>}
    <dialog className="mobile-drawer" ref={drawerRef} onClose={() => setDrawer(false)} aria-label="Library menu">
      <div className="drawer-header"><span className="brand"><span className="brand-icon"><BookOpen size={18} /></span>{site.name}</span><button className="icon-button" type="button" onClick={() => setDrawer(false)} aria-label="Close navigation"><X size={21} /></button></div>
      <Sidebar onNavigate={() => setDrawer(false)} />
    </dialog>
    <main id="main-content" tabIndex={-1}>{children}</main>
    {search && <Suspense fallback={<div className="search-loading" role="status">Loading search…</div>}><SearchDialog close={() => setSearch(false)} /></Suspense>}
  </div>
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return <nav aria-label="Breadcrumb" className="breadcrumbs"><Link to="/">Home</Link>{items.map((item, index) => <span key={index}>
    <ChevronRight size={13} aria-hidden="true" />{item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
  </span>)}</nav>
}

export function DisclosureChevron() { return <ChevronDown size={16} aria-hidden="true" /> }
