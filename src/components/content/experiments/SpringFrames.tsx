import './spring-frames.css'
import type { ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Check, Minus } from 'lucide-react'

function Wiring({step,container}:{step:number;container:boolean}) {
  return <div className="wiring-frame">
    <b>{container?'Container · definitions':'AppListener · settings'}</b>
    <div className="wiring-rows">
      {['Pool P1 + factory F1','Store S1 + clock','StudentService','ReportService'].map((label,i)=>{
        const start=Math.min(3,i+1)
        return <span key={label} data-ready={step>=start}>
          {step<start?<Minus/>:<Check/>}{label}
          {i>=2 && step===3 && <strong>→ S1</strong>}
        </span>
      })}
    </div>
  </div>
}

function Reference({step,report}:{step:number;report:boolean}) {
  return <div className="ref-frame">
    <div>{['Student','Report'].map((name,i)=><span key={name} data-lit={i===Number(report)}>{name}Service</span>)}</div>
    <svg viewBox="0 0 240 30" width="100%" height="30" preserveAspectRatio="none" aria-hidden="true">
      {[60,180].map((x,i)=><path key={x} d={'M'+x+' 0 V6 Q'+x+' 13 '+(x<120?70:170)+' 13 H120 V30'}
        data-traced={step>0&&i===Number(report)} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke"/>)}
    </svg>
    <b data-lit={step===1}>S1 · Shared store</b>
    <ArrowDown size={20}/>
    <b data-lit={step===2}>F1 · Session factory</b>
  </div>
}

function Lookup({step,labels,values}:{step:number;labels:string[];values:string[]}) {
  return <div className="lookup-frame">
    {labels.map((label,i)=><div key={label} data-step={i===step?'here':i<step?'past':'next'}>
      <small>{i<step?<Check size={13}/>:i+1}</small><span>{label}</span><b>{i>step?'—':values[i]}</b>
    </div>)}
  </div>
}

function Paths({step,second}:{step:number;second:boolean}) {
  return <div className="mediation-frame">
    <strong>Garage</strong>
    {['A','B'].map((lib,i)=><div key={lib} data-active={i===Number(second)&&step>0} data-winner={step===2&&i===0}>
      <span>Library {lib}</span><ArrowUpRight size={15}/><b>Parser {i+1}.0</b>
      {step===2&&<small>{i===0?'Selected first':'Omitted'}</small>}
    </div>)}
  </div>
}

export const springFrames:Record<string,(step:number)=>ReactNode>={
  'manual-wiring':s=><Wiring step={s} container={false}/>,
  'spring-wiring':s=><Wiring step={s} container/>,
  'student-store':s=><Reference step={s} report={false}/>,
  'report-store':s=><Reference step={s} report/>,
  'compile-path':s=><Lookup step={s} labels={['Source','Search','Type check','Output']} values={['LibraryProbe.java','dependency/*','Resolved','LibraryProbe.class']}/>,
  'run-path':s=><Lookup step={s} labels={['Launch','Find main','Link type','Print']} values={['JVM','manual/','spring-context','ApplicationContext']}/>,
  'cold-cache':s=><Lookup step={s} labels={['Read model','Choose release','Check local','Remote']} values={['POM','7.0.12','Miss','Fetch → local']}/>,
  dependency:s=><Lookup step={s} labels={['Metadata','Resolve','Store','Use']} values={['Graph','Selected JARs','Local repository','Task classpath']}/>,
  cached:s=><Lookup step={s} labels={['Request','Check local','Use']} values={['Same version','Hit','No download']}/>,
  'left-path':s=><Paths step={s} second={false}/>,
  'right-path':s=><Paths step={s} second/>
}
