import { useProgress } from '../../progress/context'
import { chapters } from '../../content/library'
import { ArrowDown, ArrowUp, FileText, Search } from 'lucide-react'
import { useDeferredValue, useEffect, useState, useId, useMemo, useRef, type FormEvent, type KeyboardEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { highlightParts } from './model'
import '../../styles/search.css'

function Highlight({ text, query }: { text: string; query: string }) {
  return highlightParts(text, query).map((part, index) => part.matching ? <mark key={index}>{part.text}</mark> : part.text)
}

export function SearchBox({ query, change, modal = false, close }: {
  query: string
  change: (query: string) => void
  modal?: boolean
  close?: () => void
}) {
  const navigate = useNavigate()
  const {data}=useProgress()
  const term=query.trim().toLowerCase()
  const commands=[
    ['Home','/'],['Library','/library'],['Java Master Notes','/library/java'],['Roadmap','/library/java/roadmap'],['Handbook guide','/library/java/handbook-guide'],['Progress','/progress'],['Bookmarks','/bookmarks']
  ].filter(([name])=>term?name.toLowerCase().includes(term):name!=='Home').slice(0,4)
  const saved=chapters.flatMap(c=>[
    {title:c.title,href:c.path,id:c.id},
    ...c.sections.map(section=>({title:section.number+' '+section.title,href:c.path+'#'+section.anchor,id:section.id}))
  ]).filter(e=>data.bookmarks.includes(e.id)&&e.title.toLowerCase().includes(term)).slice(0,3)
  const resultsId = useId()
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const deferred = useDeferredValue(query)
  const hasQuery = term.length >= 2
  const [catalog, setCatalog] = useState<typeof import('./catalog') | 'failed'>()
  useEffect(() => {
    if (!hasQuery || catalog) return
    let active = true
    import('./catalog').then(
      loaded => { if (active) setCatalog(loaded) },
      () => { if (active) setCatalog('failed') },
    )
    return () => { active = false }
  }, [hasQuery, catalog])
  const hits = useMemo(() => !catalog || catalog === 'failed' || deferred.trim().length < 2
    ? [] : catalog.searchLibrary(deferred, modal ? 8 : 40), [catalog, deferred, modal])
  const hasMore = modal && hasQuery && hits.length > 0
  const ready = query === deferred && (!hasQuery || !!catalog)

  function moveSelection(event: KeyboardEvent) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const links = Array.from(list.current?.querySelectorAll('a') ?? [])
    if (!links.length || !ready) return
    const current = links.findIndex(link => link === document.activeElement)
    const next = current + (event.key === 'ArrowDown' ? 1 : -1)
    if (current < 0 && next < 0) return
    event.preventDefault()
    const target = next < 0 ? input.current : links[Math.min(next, links.length - 1)]
    target?.focus()
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!modal || !ready || !query.trim()) return
    const destination=hits[0]?.href??saved[0]?.href??commands[0]?.[1]
    if(!destination)return
    close?.()
    navigate(destination)
  }

  return <div className="search-box" onKeyDown={moveSelection}>
    <form role="search" onSubmit={submit} className="search-field">
      <Search size={19} aria-hidden="true" />
      <input ref={input} aria-label="Search the library" aria-controls={resultsId} type="search" value={query}
        onChange={event => change(event.target.value)} placeholder="Search articles, terms, and code…" maxLength={160} />
    </form>
    <div className="search-status" role="status" aria-live="polite">
      {!hasQuery ? 'Enter at least two characters to search.' : !ready ? 'Searching…' :
        catalog === 'failed' ? 'Lesson search could not load. Reload to try again. Bookmarks and shortcuts are still available.' :
        hits.length ? `${hits.length} ${hits.length === 1 ? 'result' : 'results'}${modal ? ' shown' : ''}` : commands.length||saved.length?'No lesson matches. Try a shortcut below.':'No results found.'}
    </div>
    {!query && <div className="suggested-searches">
      {['JVM', 'Collections', 'Threads', 'Hibernate', 'Maven'].map(term =>
        <button type="button" className="button" key={term} onClick={() => { change(term); input.current?.focus() }}>{term}</button>)}
    </div>}
    <ul id={resultsId} ref={list} className="search-results" aria-label="Search results" aria-busy={!ready}>
      {hasQuery && ready && hits.map(hit => <li key={hit.id}>
        <Link className="search-result" to={hit.href} onClick={e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)close?.()}}>
          <FileText size={17} aria-hidden="true" />
          <span className="search-result-body">
            <span className="search-result-path">{[hit.subject, hit.chapter, hit.section].filter(Boolean).join(' / ')}</span>
            <strong><Highlight text={hit.title} query={deferred} /></strong>
            {hit.excerpt && <span className="search-excerpt"><Highlight text={hit.excerpt} query={deferred} /></span>}
          </span>
        </Link>
      </li>)}
      {ready&&saved.length>0&&<li className="search-group"><h3>Bookmarks</h3>{saved.map(item=><Link key={item.id} to={item.href} onClick={e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)close?.()}}>{item.title}</Link>)}</li>}
      {ready&&commands.length>0&&<li className="search-group"><h3>Go to</h3>{commands.map(([name,to])=><Link key={to} to={to} onClick={e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)close?.()}}>{name}</Link>)}</li>}
    </ul>
    {modal && <footer className="search-footer">
      {hasMore && <Link className="button" to={`/search?q=${encodeURIComponent(query.trim())}`} onClick={e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)close?.()}}>View all results</Link>}
      <span className="search-key-hint"><kbd><ArrowUp size={12} aria-label="Up" /></kbd><kbd><ArrowDown size={12} aria-label="Down" /></kbd> Navigate <kbd>Enter</kbd> Open <kbd>Esc</kbd> Close</span>
    </footer>}
  </div>
}
