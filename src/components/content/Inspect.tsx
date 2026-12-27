import { CaseDrawing } from './experiments/Cases'
import { useState, type ReactNode } from 'react'
import { MousePointerClick } from 'lucide-react'

export type Cases = readonly (readonly [string,string])[]

export function Inspect({id,items,children,label='Try a case'}: {
  id?:string
  items:Cases
  children?:(active:number)=>ReactNode
  label?:string
}) {
  const [index,select]=useState(0)
  const current=Math.min(index,items.length-1)
  return <div className="inspect">
    {children?.(current)}
    <div className="inspect-switch" role="group" aria-label={label}>
      <span><MousePointerClick size={15}/>{label}</span>
      {items.map(([choice],i)=><button type="button" key={choice} aria-pressed={current===i}
        onKeyDown={event=>{
          if(event.altKey || event.ctrlKey || event.metaKey) return
          const next=event.key==='ArrowRight' ? (i+1)%items.length :
            event.key==='ArrowLeft' ? (i-1+items.length)%items.length :
            event.key==='Home' ? 0 : event.key==='End' ? items.length-1 : null
          if(next===null) return
          event.preventDefault()
          select(next)
          event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus()
        }}
        onClick={()=>select(i)}>{choice}</button>)}
    </div>
    {id && <CaseDrawing key={id} id={id} active={current}/>}
    <div className="inspect-result" aria-live="polite" aria-atomic="true">
      <span key={current}>{items[current][1]}</span>
    </div>
  </div>
}
