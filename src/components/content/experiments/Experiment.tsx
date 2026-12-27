import { playback } from './Playback'
import { useState,type ReactNode } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { fundamentals } from './Fundamentals'
import { objects } from './Objects'
import { execution } from './Execution'
import { backend } from './Backend'
import type { Experiments } from './Drawing'

export const experiments:Experiments={...fundamentals,...objects,...execution,...backend}

export function Experiment({id,step,onEdit,children}:{children:ReactNode;id:string;step:number;onEdit:()=>void}) {
  const [question,input,draw]=experiments[id]
  const [value,setValue]=useState('start' in input?input.start:0)
  function change(n:number){
    onEdit()
    setValue(n)
  }
  return <div className="experiment" data-experiment={id} role="group" aria-label={question}>
    {step<0 ? <>
    <div className="ex-question"><SlidersHorizontal size={15} aria-hidden="true"/>{question}</div>
    {'min' in input?<label className="ex-range">
      <input type="range" aria-label={question} min={input.min} max={input.max} value={value} onChange={e=>change(+e.target.value)}/>
      <b>{value}{input.unit}</b>
    </label>:<div className="ex-options">
      {input.map((choice,i)=><button type="button" key={choice} aria-pressed={i===value}
        aria-label={question+' · '+choice} onClick={()=>change(i)}>{choice}</button>)}
    </div>}
    <div className="ex-display" aria-live="polite" aria-atomic="true">{draw(value,step)}</div>
    </>:<>
      <button type="button" className="ex-change" onClick={onEdit}><SlidersHorizontal size={15} aria-hidden="true"/>Try it · {question}</button>
      <div className="ex-display" aria-live="polite" aria-atomic="true" data-frame={step}>
        {playback[id](step)}
        {children}
      </div>
    </>}
  </div>
}
