import { ArrowDown, ArrowUp, FileText, Search } from 'lucide-react'
import { useDeferredValue, useId, useMemo, useRef, type FormEvent, type KeyboardEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { searchLibrary } from './catalog'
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
  const resultsId = useId()
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const deferred = useDeferredValue(query)
  const hits = useMemo(() => searchLibrary(deferred, modal ? 8 : 40), [deferred, modal])
  const hasQuery = query.trim().length >= 2
  const hasMore = modal && hasQuery && hits.length > 0
  const ready = query === deferred

  function moveSelection(event: KeyboardEvent) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const links = Array.from(list.current?.querySelectorAll('a') ?? [])
    if (!links.length || !hasQuery) return
    const current = links.findIndex(link => link === document.activeElement)
    const next = current + (event.key === 'ArrowDown' ? 1 : -1)
    if (current < 0 && next < 0) return
    event.preventDefault()
    const target = next < 0 ? input.current : links[Math.min(next, links.length - 1)]
    target?.focus()
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!modal || !ready || !hits[0]) return
    const destination = hits[0].href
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
        hits.length ? `${hits.length} ${hits.length === 1 ? 'result' : 'results'}${modal ? ' shown' : ''}` : 'No results found.'}
    </div>
    {!query && <div className="suggested-searches">
      {['JVM', 'Collections', 'Threads', 'Hibernate', 'Maven'].map(term =>
        <button type="button" className="button" key={term} onClick={() => { change(term); input.current?.focus() }}>{term}</button>)}
    </div>}
    <ul id={resultsId} ref={list} className="search-results" aria-label="Search results" aria-busy={!ready}>
      {hasQuery && ready && hits.map(hit => <li key={hit.id}>
        <Link className="search-result" to={hit.href} onClick={close}>
          <FileText size={17} aria-hidden="true" />
          <span className="search-result-body">
            <span className="search-result-path">{[hit.subject, hit.chapter, hit.section].filter(Boolean).join(' / ')}</span>
            <strong><Highlight text={hit.title} query={deferred} /></strong>
            {hit.excerpt && <span className="search-excerpt"><Highlight text={hit.excerpt} query={deferred} /></span>}
          </span>
        </Link>
      </li>)}
    </ul>
    {modal && <footer className="search-footer">
      {hasMore && <Link className="button" to={`/search?q=${encodeURIComponent(query.trim())}`} onClick={close}>View all results</Link>}
      <span className="search-key-hint"><kbd><ArrowUp size={12} aria-label="Up" /></kbd><kbd><ArrowDown size={12} aria-label="Down" /></kbd> Navigate <kbd>Enter</kbd> Open <kbd>Esc</kbd> Close</span>
    </footer>}
  </div>
}
