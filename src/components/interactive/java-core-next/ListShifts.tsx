import { useContext, useLayoutEffect, useRef, useState } from 'react'
import { MotionPaused } from '../../home/motion'
import { Action, Metrics, NumberField, ResetButton, SimulationShell } from './controls'

const initial = ['A','B','C','D'].map((value,id)=>({value,id}))

export function ListShifts(){
  const [values,setValues] = useState(initial)
  const [index,setIndex] = useState(1)
  const [last,setLast] = useState('')
  const nextId = useRef(initial.length)
  const list = useRef<HTMLOListElement>(null)
  const previous = useRef(new Map<string,DOMRect>())
  const paused = useContext(MotionPaused)

  function edit(insert:boolean) {
    const slots = list.current!.querySelectorAll('b')
    previous.current = new Map(Array.from(slots,el=>[el.dataset.slot!,el.getBoundingClientRect()]))
    const tail = values.slice(index+(insert?0:1))
    const item = insert ? [{value:'X',id:nextId.current++}] : []
    setValues([...values.slice(0,index),...item,...tail])
    setLast((insert?'Inserted X':'Removed '+values[index].value)+' at '+index+' · '+
      (tail.length ? tail.length+' reference'+(tail.length===1?'':'s')+' shifted '+(insert?'right':'left') : 'no references shifted'))
  }

  // Animate the references, leaving each numbered array position in place.
  useLayoutEffect(()=>{
    const before = previous.current
    previous.current = new Map()
    if(paused || !before.size || !Element.prototype.animate) return
    const moves = Array.from(list.current!.querySelectorAll('b'),el=>{
      const from = before.get(el.dataset.slot!)
      const to = el.getBoundingClientRect()
      const transform = from ? 'translate('+(from.x-to.x)+'px,'+(from.y-to.y)+'px)' : 'translateY(-10px)'
      return el.animate([{transform,opacity:from?1:0},{transform:'none',opacity:1}],
        {duration:340,delay:from?0:140,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'})
    })
    return ()=>moves.forEach(a=>a.cancel())
  },[values,paused])

  return <SimulationShell title="List insertion and removal" instruction="Insert or remove at an index and inspect the reference shifts in an array-backed list.">
    <NumberField label="Index" value={index} min={0} max={values.length} onChange={n=>setIndex(Math.trunc(n))}/>
    <ol className="shift-slots" ref={list} start={0} aria-label="Indexed references">
      {values.map(({id,value},i)=><li key={id} data-target={i===index}>
        <small>{i}</small><b data-slot={id}>{value}</b>
      </li>)}
      <li data-target={index===values.length}><small>{values.length}</small><em>End</em></li>
    </ol>
    <div className="sim-controls">
      <Action onClick={()=>edit(true)}>insert X</Action>
      <Action onClick={()=>edit(false)} disabled={index>=values.length}>remove(index)</Action>
      <ResetButton onClick={()=>{setValues(initial);setIndex(1);setLast('')}}/>
    </div>
    <div role="status">{last || 'Select the end index to append without shifting any references.'}</div>
    <Metrics rows={[[ 'Shifts on next insert',values.length-index],['Shifts on next removal',index===values.length?'—':values.length-index-1],['Indexed read','O(1)']]} />
  </SimulationShell>
}
