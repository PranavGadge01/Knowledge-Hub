import { useState } from 'react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'

// Long labels work better on a vertical track. Keep the complete sequence
// visible while readers move the cursor, including on narrow screens.
export function Flow({ steps }: { steps: string[] }) {
  const [cursor, setCursor] = useState<number | null>(null)
  const last = steps.length - 1
  const vertical = steps.length > 5 || steps.some(s => s.length > 35)
  if (last < 0) return null
  return <div className="flow" data-direction={vertical ? 'column' : 'row'}>
    <ol className="flow-nodes">
      {steps.map((step,i) => <li key={i} data-state={cursor === null ? undefined : i === cursor ? 'active' : i < cursor ? 'visited' : 'waiting'}>
        {i > 0 && <ArrowRight size={16} aria-hidden="true" />}
        <button type="button" onClick={() => setCursor(i === cursor ? null : i)} aria-pressed={cursor === i}>
          <span aria-hidden="true">{cursor !== null && i < cursor ? <Check size={13}/> : i + 1}</span>
          {step}
        </button>
      </li>)}
    </ol>
    {last > 0 && <div className="flow-controls">
      <button type="button" aria-label="Previous position" disabled={cursor === null || cursor === 0}
        onClick={() => setCursor(Math.max(0, (cursor ?? 0) - 1))}><ChevronLeft size={15}/></button>
      <span aria-live="polite" aria-atomic="true">{cursor === null ? steps.length + ' steps' : <>
        {cursor+1} / {steps.length}<span className="sr-only"> {steps[cursor]}</span></>}</span>
      <button type="button" className="flow-action" onClick={() => setCursor(cursor === last ? null : (cursor ?? -1) + 1)}>
        {cursor === last ? <>Reset trace<RotateCcw size={13}/></> : <>{cursor === null ? 'Trace' : 'Continue trace'}<ChevronRight size={15}/></>}
      </button>
    </div>}
  </div>
}
