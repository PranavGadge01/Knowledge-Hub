import { useRef, useState, type ReactNode } from 'react'
import { ChevronDown, Lightbulb, PencilLine } from 'lucide-react'

export function ReasoningCheck({ children }: { children: ReactNode }) {
  const [draft,setDraft]=useState(false)
  const prediction=useRef<HTMLTextAreaElement>(null)
  return <div className="reasoning-check" role="group" aria-label="Practice reasoning">
    <div className="reasoning-title"><Lightbulb size={17}/>Think it through</div>
    {children}
    <button type="button" className="draft-toggle" aria-expanded={draft} onClick={()=>{
      setDraft(!draft)
      if(!draft) requestAnimationFrame(()=>prediction.current?.focus({preventScroll:true}))
    }}>
      <PencilLine size={14}/>{draft?'Hide draft':'Write a prediction'}
    </button>
    <div hidden={!draft} className="draft">
      <textarea ref={prediction} rows={3} aria-label="Your prediction" placeholder="What will happen, and why?" />
      <small>For comparison only. Your draft clears when you leave this lesson.</small>
    </div>
  </div>
}

export function ReasoningAnswer({ children }: { children: ReactNode }) {
  return <details className="answer-reveal reasoning-answer">
    <summary>Check your reasoning<ChevronDown size={16}/></summary>
    {children}
  </details>
}
