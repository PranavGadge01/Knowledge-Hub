import { useEffect, useRef, useState } from 'react'
import { Play, Pause } from 'lucide-react'

// Step through the same state transitions used by Next, one at a time.
export function StepPlayback({step,last,onStep}:{step:number;last:number;onStep:(n:number)=>void}) {
  const [playing,setPlaying]=useState(false)
  const button=useRef<HTMLButtonElement>(null)
  const advance=useRef(onStep)
  useEffect(()=>{advance.current=onStep},[onStep])
  useEffect(()=>{
    if(!playing) return
    const group=button.current!.parentElement!
    const stop=()=>setPlaying(false)
    const manual=(event:Event)=>{if(!button.current?.contains(event.target as Node)) stop()}
    const observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()})

    document.addEventListener('visibilitychange',stop)
    const lab=group.closest('.sim,.advanced-lab')??group
    observer.observe(lab)
    lab.addEventListener('click',manual,true)
    lab.addEventListener('input',stop,true)
    const timer=window.setTimeout(()=>{
      if(step<last) advance.current(step+1)
      if(step+1>=last) stop()
    },2400)
    return ()=>{
      clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange',stop)
      lab.removeEventListener('click',manual,true)
      lab.removeEventListener('input',stop,true)
    }
  },[step,last,playing])
  if(last<1) return null
  return <button type="button" ref={button} className="button" onClick={()=>{
    if(!playing && step>=last) onStep(0)
    setPlaying(!playing)
  }}>{playing?<><Pause size={14}/>Pause simulation</>:<><Play size={14}/>Play simulation</>}</button>
}
