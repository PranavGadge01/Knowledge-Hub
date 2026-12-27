import { useState } from 'react'
import { ArrowDown, CornerUpLeft, RotateCcw } from 'lucide-react'

type BranchProps = {
  start: string; condition: string; whenTrue: string[]; whenFalse: string[]; end?: string; repeat?: string; caption: string
}

export function DecisionFlow({ start, condition, whenTrue, whenFalse, end, repeat, caption }: BranchProps) {
  const [marks, setMarks] = useState(40)
  const [iteration, setIteration] = useState(1)
  const loop = !!repeat
  const passes = loop ? iteration <= 5 : marks >= 40
  const result = loop ? (passes ? 'Print ' + iteration + ', then set i to ' + (iteration+1) : 'Exit the loop') :
    (passes ? 'Print Pass' : 'Print Fail')
  return <figure className="diagram decision-flow">
    <div className="branch-input">
      {loop ? <>
        <strong>i = {iteration}</strong>
        <button type="button" className="button primary" disabled={!passes} onClick={() => setIteration(iteration+1)}>Run iteration</button>
        <button type="button" className="button" onClick={() => setIteration(1)}><RotateCcw size={14}/>Restart loop</button>
      </> : <label>Marks <input type="range" min="0" max="100" value={marks} onChange={e=>setMarks(+e.target.value)}/><b>{marks}</b></label>}
    </div>
    <div className="decision-node">{start}</div>
    <ArrowDown size={16} aria-hidden="true" />
    <div className="decision-node question">{condition}</div>
    <div key={loop ? iteration : String(passes)} className="decision-branches">
      {[whenTrue,whenFalse].map((path, i) => <div key={i} data-active={passes === (i === 0)}>
        <strong>{i === 0 ? 'True' : 'False'}</strong>
        {path.map(step => <div className="decision-node" key={step}>{step}</div>)}
        {i===0 && repeat && <span className="decision-repeat"><CornerUpLeft size={15} aria-hidden="true" />{repeat}</span>}
      </div>)}
    </div>
    {end && <><ArrowDown size={16} aria-hidden="true" /><div className="decision-node">{end}</div></>}
    <div className="branch-result" aria-live="polite">{loop ? iteration+' ≤ 5' : marks+' ≥ 40'} → {String(passes)} → {result}</div>
    {loop && <div className="loop-tape" aria-label="Printed output">
      <span>Output</span>{[1,2,3,4,5].map(n=><code key={n} data-printed={n<iteration}>{n<iteration?n:'·'}</code>)}
    </div>}
    <figcaption>{caption}</figcaption>
  </figure>
}
