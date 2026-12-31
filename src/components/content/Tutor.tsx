import { useId, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, CircleHelp, X } from 'lucide-react'
import './tutor.css'

type Copy = { children: ReactNode }

// Keep the explanation in the reading flow so zoom and narrow screens need no
// popover positioning. The referring paragraph stays mounted during a detour.
export function Term({ title, children, href, lesson }: Copy & { title: string; href: string; lesson: string }) {
  const [expanded, setExpanded] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const id = useId()
  function close() {
    setExpanded(false)
    trigger.current?.focus()
  }
  return <span className="tutor-term" onKeyDown={event => {
    if (expanded && event.key === 'Escape') {
      event.stopPropagation()
      close()
    }
  }}>
    <button type="button" ref={trigger} aria-expanded={expanded} aria-controls={id}
      onClick={() => setExpanded(!expanded)}>{title}</button>
    <span id={id} hidden={!expanded} className="term-reading">
      <button type="button" aria-label={'Close definition of ' + title} onClick={close}><X size={16} /></button>
      <strong>{title}</strong> · {children}
      <a href={href} target="_blank" rel="noopener">{lesson} <ArrowUpRight size={14} aria-hidden /> (new tab)</a>
    </span>
  </span>
}

export function Doubts({ children }: Copy) {
  return <div className="tutor-doubts">
    <strong><CircleHelp size={17} aria-hidden />Questions you might be thinking</strong>
    {children}
  </div>
}

export function Doubt({ title, children }: Copy & { title: string }) {
  return <details className="technical-details"><summary>{title}</summary>{children}</details>
}

export function Remember({ children }: Copy) {
  return <aside className="tutor-recall"><strong>Simply remember</strong>{children}</aside>
}

export function Interview({ title, children }: Copy & { title: string }) {
  return <details className="technical-details tutor-interview">
    <summary><span>Interview follow-up</span>{title}</summary>
    {children}
  </details>
}
