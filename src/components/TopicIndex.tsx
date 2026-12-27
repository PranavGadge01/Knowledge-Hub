import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Check, ChevronDown, ChevronRight } from 'lucide-react'
import { matchesTopic, sectionHref } from '../content/library'
import type { Chapter } from '../content/types'
import { useProgress } from '../progress/context'

export function TopicIndex({chapter,query='',manage=false,defaultOpen=false}:{chapter:Chapter;query?:string;manage?:boolean;defaultOpen?:boolean}){
  const {data,toggle}=useProgress()
  const panel=useId()
  const matches=chapter.sections.filter(s=>matchesTopic(s,query))
  const [expanded,expand]=useState(defaultOpen||matches.length>0)
  const [remaining,filter]=useState(false)
  const done=new Set(data.sections)
  const source=matches.length?matches:chapter.sections
  const rows=source.filter(s=>!remaining||!done.has(s.id))
  const last=data.visits.find(v=>v.chapterId===chapter.id)
  function mark(button: HTMLButtonElement, id: string) {
    // A filter can remove either the focused row or its entire chapter.
    const row = button.closest('li')
    const neighbour = row?.nextElementSibling ?? row?.previousElementSibling
    const next = neighbour?.querySelector<HTMLButtonElement>('.topic-check')
      ?? button.closest('.topic-index')?.querySelector('input')
    const filters = button.closest('section')?.querySelector<HTMLInputElement>('input[type=search]')
    toggle('sections', id)
    requestAnimationFrame(() => {
      if (!button.isConnected && document.activeElement === document.body)
        (next?.isConnected ? next : filters)?.focus()
    })
  }
  return <div className="topic-controls">
    <button type="button" className="index-trigger" aria-expanded={expanded} aria-controls={panel}
      onClick={()=>expand(!expanded)}>
      <ChevronDown size={14}/>
      {matches.length?matches.length+' matching '+(matches.length===1?'topic':'topics'):expanded?'Hide topics':manage?'Track topics':'View topics'}
      <span className="sr-only"> for {chapter.title}</span>
    </button>
    {!manage && <Link className="index-progress" to={'/progress#track-'+chapter.id}>Checklist<span className="sr-only"> for Chapter {chapter.number}</span><ChevronRight size={13}/></Link>}
    <div className="topic-index" id={panel} hidden={!expanded}>
      {expanded&&<>
        <div className="topic-filter">
          <strong aria-live="polite">{rows.length} {rows.length===1?'topic':'topics'}</strong>
          <label><input type="checkbox" checked={remaining} onChange={e=>filter(e.target.checked)}/> Unfinished only</label>
        </div>
        {!rows.length&&<p className="all-finished">All listed topics are complete.</p>}
        <ol>{rows.map(s=>{
          const complete=done.has(s.id)
          return <li key={s.id} data-done={complete}>
            {manage ? <button type="button" className="topic-check" aria-label={'Complete topic '+s.number+' '+s.title}
              aria-pressed={complete} onClick={event=>mark(event.currentTarget,s.id)}>
              <span>{complete&&<Check size={13}/>}</span>
            </button>:complete?<Check size={15} aria-label="Complete"/>:<span className="topic-dot"/>}
            <Link to={sectionHref(chapter,s.anchor)}>
              <span>{s.number}</span><span>{s.title}</span>
              {last?.anchor===s.anchor&&<small>Last read</small>}
              {data.bookmarks.includes(s.id)&&<Bookmark size={13} aria-label="Bookmarked"/>}
              <ChevronRight size={14}/>
            </Link>
          </li>
        })}</ol>
      </>}
    </div>
  </div>
}
