import { useState } from 'react'
import { ArrowDown, ArrowRight, Check, Circle, CircleDot, TriangleAlert } from 'lucide-react'
import { StepPlayback } from '../content/StepPlayback'
import './spring-lab.css'

type Run = { input: string; path: string[]; explanation: string; failed?: boolean }
type Props = { question: string; runs: Run[]; view?: 'route' | 'timeline' | 'compare' }

// Simulations are local to a topic. Each branch is a worked trace, never executable learner input.
export function SpringLab({ question, runs, view='route' }: Props) {
  const [selected, choose] = useState(0)
  const [index, seek] = useState(0)
  const run = runs[selected]
  const last = run.path.length - 1
  const end = index === last
  return <section className="sim spring-lab" aria-label={question}>
    <h4>{question}</h4>
    <div className="spring-input" role="group" aria-label="Choose a case">
      {runs.map(({input}, i) => <button key={input} type="button" aria-pressed={selected===i}
        onClick={() => { choose(i); seek(0) }}>{input}</button>)}
    </div>
    <ol className="spring-path" data-view={view} key={selected}>
      {run.path.map((item,i) => {
        const [name,value] = item.split('|')
        const Icon = i===last && run.failed && end ? TriangleAlert : i<index ? Check : i===index ? CircleDot : Circle
        return <li key={i} data-done={i<index} data-error={i===last && run.failed && end}
          aria-current={i===index?'step':undefined}>
          <button type="button" onClick={()=>seek(i)}>
            <span><Icon size={14} aria-hidden="true" />{name}</span>
            <code>{i<=index ? value : '…'}</code>
          </button>
          {i<last && view!=='compare' && <><ArrowRight size={16}/><ArrowDown size={16}/></>}
        </li>
      })}
    </ol>
    <div className="spring-readout" role="status" aria-atomic="true">
      <strong>{index+1} / {last+1} · {run.path[index].replace('|',' → ')}</strong>
      {end && <span>{run.explanation}</span>}
    </div>
    <div className="sim-controls">
      <button type="button" className="button" disabled={!index} onClick={()=>seek(index-1)}>Back</button>
      <button type="button" className="button" onClick={()=>seek(end ? 0 : index+1)}>{end?'Reset':'Next step'}</button>
      <StepPlayback key={selected} step={index} last={last} onStep={seek}/>
      {!end && index<last-1 && <button type="button" className="button" onClick={()=>seek(last)}>Show result</button>}
    </div>
  </section>
}
