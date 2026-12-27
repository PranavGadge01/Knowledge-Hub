import { Experiment } from './experiments/Experiment'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react'

// Long labels work better on a vertical track. Keep the complete sequence
// visible while readers move the cursor, including on narrow screens.
export function Flow({ steps, states, samples, experiment }: { experiment:string; steps: string[]; states?: string[]; samples?: string[] }) {
  const [cursor, setCursor] = useState<number | null>(null)
  const last = steps.length - 1
  const [playing,setPlaying]=useState(false)
  const track=useRef<HTMLDivElement>(null)
  const text=cursor===null?'':states?.[cursor] ?? steps[cursor]
  const duration=Math.max(1700,850+text.split(/\s+/).length*325)
  function seek(index:number|null) {
    setPlaying(false)
    setCursor(index)
  }
  useEffect(()=>{
    if (!playing || cursor === null || cursor >= last) return

    const advance=window.setTimeout(()=>{
      setCursor(cursor+1)
      if(cursor+1===last) setPlaying(false)
    }, duration)
    const stop=()=>{ if(document.hidden) setPlaying(false) }
    const visibility=new IntersectionObserver(([entry])=>{ if(!entry.isIntersecting) setPlaying(false) })
    visibility.observe(track.current!)
    document.addEventListener('visibilitychange',stop)
    return ()=>{
      window.clearTimeout(advance)
      visibility.disconnect()
      document.removeEventListener('visibilitychange',stop)
    }
  },[cursor,playing,last,duration])
  const vertical = steps.length > 5 || steps.some(s => s.length > 35)
  if (last < 0) return null
  return <div ref={track} className="flow" data-direction={vertical ? 'column' : 'row'}>
    <ol className="flow-nodes">
      {steps.map((step,i) => <li key={i} data-state={cursor === null ? undefined : i === cursor ? 'active' : i < cursor ? 'visited' : 'waiting'}>
        {i > 0 && <ArrowRight size={16} aria-hidden="true" />}
        <button type="button" onClick={() => seek(i === cursor ? null : i)} aria-pressed={cursor === i}>
          <span aria-hidden="true">{cursor !== null && i < cursor ? <Check size={13}/> : i + 1}</span>
          {step}
        </button>
      </li>)}
    </ol>
    <Experiment id={experiment} step={cursor??-1} onEdit={()=>seek(null)}>
      {cursor!==null && states && <div className="flow-state">
        <div className="step-reading" key={cursor}>
          {samples && <code>{samples[cursor]}</code>}
          <span>{states[cursor]}</span>
        </div>
      </div>}
    </Experiment>
    <div className="trace-track" aria-hidden="true">
      <i style={{width:((cursor ?? -1)+1)*100/steps.length+'%'}}/>
      {playing && cursor!==null && cursor<last && <span key={cursor} style={{width:100/steps.length+'%',animationDuration:duration+'ms'}}/>}
    </div>
    {last > 0 && <div className="flow-controls">
      <button type="button" aria-label="Previous position" disabled={cursor === null || cursor === 0}
        onClick={() => seek(Math.max(0, (cursor ?? 0) - 1))}><ChevronLeft size={15}/></button>
      <span aria-live={states ? undefined : 'polite'} aria-atomic={states ? undefined : 'true'}>{cursor === null ? steps.length + ' steps' : <>
        {cursor+1} / {steps.length}<span className="sr-only"> {steps[cursor]}</span></>}</span>
      <button type="button" className="flow-play" aria-label={playing?'Pause steps':'Play steps'}
        onClick={()=>{
          if(cursor === null || cursor === last) setCursor(0)
          setPlaying(!playing)
        }}>{playing?<Pause size={14}/>:<Play size={14}/>}<span>{playing?'Pause':'Play'}</span></button>
      <button type="button" className="flow-action" onClick={() => seek(cursor === last ? null : (cursor ?? -1) + 1)}>
        {cursor === last ? <>Reset trace<RotateCcw size={13}/></> : <>{cursor === null ? 'Trace' : 'Continue trace'}<ChevronRight size={15}/></>}
      </button>
    </div>}

  </div>
}
