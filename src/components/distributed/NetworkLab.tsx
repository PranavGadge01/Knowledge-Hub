import { useState } from 'react'
import { ArrowLeft, ArrowRight, Ban, Check, RotateCcw, Server, Database, KeyRound, User, Waypoints, Mail, Cloud } from 'lucide-react'
import { StepPlayback } from '../content/StepPlayback'
import type { Diagram, Experiment } from './model'
import './network.css'

// Prefixes carry a text equivalent so an outcome never relies on colour alone.
function datum(label: string) {
  const flag = label[0]
  const state = flag==='!'?'blocked':flag==='+'?'done':flag==='*'?'active':'idle'
  return {state, text:state==='idle'?label:label.slice(1)}
}

function nodeSymbol(text:string) {
  if (/DB|store|outbox|table/i.test(text)) return Database
  if (/token|Keycloak|TLS|cert|policy/i.test(text)) return KeyRound
  if (/student|user|browser|caller|worker/i.test(text)) return User
  if (/gateway|edge|balancer/i.test(text)) return Waypoints
  if (/broker|queue|event|topic/i.test(text)) return Mail
  if (/registry|Eureka|config/i.test(text)) return Cloud
  return Server
}

function DiagramView({diagram:d}:{diagram:Diagram}) {
  switch (d.kind) {
    case 'routes': return <div className="net-routes">
      <span><Waypoints aria-hidden="true" size={20}/>{d.sender}</span>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {d.targets.map((_,i)=>{
          const y=100*(i+.5)/d.targets.length
          return <path key={i} d={`M0 50 C50 50 50 ${y} 100 ${y}`} vectorEffect="non-scaling-stroke"/>
        })}
        <g key={d.packets.join('-')+d.sender}>
          {d.packets.map((j,i)=>{
            const y=100*(j+.5)/d.targets.length
            return <path key={i} d={`M0 50 C50 50 50 ${y} 100 ${y}`} pathLength={100}
              vectorEffect="non-scaling-stroke" style={{animationDelay:i*.28+'s'}}/>
          })}
        </g>
      </svg>
      <div>{d.targets.map((label,i)=>{
        const {text,state}=datum(label)
        return <span data-state={state} key={i}>{state==='blocked'?<Ban size={16} aria-hidden="true"/>:
          <Server size={16} aria-hidden="true"/>}{text}</span>
      })}</div>
    </div>
    case 'breaker': return <div className="net-breaker" data-position={d.state}>
      <span>Caller</span>
      <div>
        <svg viewBox="0 0 184 56" aria-hidden="true">
          <path d="M1 42H66 M118 42H183"/>
          <path className="net-switch" d="M66 42H118"/>
          <circle cx="66" cy="42" r="4"/><circle cx="118" cy="42" r="4"/>
          <path className="net-current" d="M1 42H183" pathLength={100}/>
        </svg>
        <b>{d.state==='Open'?'Calls blocked':d.state==='Half-open'?'1 probe':'Calls pass'}</b>
      </div>
      <span>Catalog</span>
    </div>
    case 'exchange': return <div className="net-sequence" style={{gridTemplateColumns:'repeat('+d.actors.length+',minmax(0,1fr))'}}>
      {d.actors.map((name,i)=><strong key={name} style={{gridColumn:i+1}}>{name}</strong>)}
      {d.messages.map(([from,to,label],i)=>{
        const {state,text}=datum(label)
        return <div key={i+label} data-state={state} data-back={from>to}
          style={{gridRow:i+2,gridColumn:(Math.min(from,to)+1)+' / '+(Math.max(from,to)+2)}}>
          <span className="sr-only">{d.actors[from]} to {d.actors[to]} </span>
          {text}
          <i aria-hidden="true" style={{marginInline:(50/(1+Math.abs(to-from)))+'%'}}/>
        </div>
      })}
    </div>
    case 'path': return <div className="net-path">
      {d.nodes.map((entry,i)=>{
        const {state,text}=datum(entry)
        const Icon=state==='blocked'?Ban:nodeSymbol(text)
        return <div key={i} data-focus={d.focus===i} data-state={state}>
          <span><Icon aria-hidden="true" size={19}/>{text}</span>
          {i<d.nodes.length-1&&<i data-send={i+1===d.focus} aria-hidden="true"><ArrowRight size={14}/></i>}
        </div>
      })}
    </div>
    case 'ledger': return <dl className="net-ledger">
      {d.rows.map(([label,val])=>{
        const {state,text}=datum(val)
        return <div key={label}><dt>{label}</dt><dd key={val} data-state={state}>
          {state==='blocked'?'× ':state==='done'?'✓ ':''}{text}</dd></div>
      })}
    </dl>
    case 'queue': return <div className="net-slots">
      <strong>{d.name}</strong><div>{d.slots.map((label,i)=>{
        const {state,text}=datum(label)
        return <span key={i+'-'+label} data-state={state}>
          {state==='done'?<Check aria-hidden="true" size={13}/>:state==='blocked'?<Ban aria-hidden="true" size={13}/>:null}{text}
        </span>
      })}</div>
    </div>
    case 'scale': return <div className="net-scale">
      {d.bars.map(([name,from,to])=><div key={name}>
        <span>{name}</span>
        <div className="net-track" aria-hidden="true">
          <i style={{left:from*100/d.max+'%',width:(to-from)*100/d.max+'%'}}/>
        </div>
        <span>{from===to&&from>0?'—':(from!==0?from+'–':'')+to+d.unit}</span>
      </div>)}
    </div>
    case 'gauge': return <div className="net-gauge">
      <svg viewBox="0 0 84 84" aria-hidden="true">
        <circle cx="42" cy="42" r="35"/>
        <circle cx="42" cy="42" r="35" pathLength={100} strokeDasharray="100" strokeDashoffset={100*(1-d.fraction)} />
      </svg>
      <div><strong>{d.value}</strong><span>{d.label}</span></div>
    </div>
  }
}

export function NetworkLab({experiment:lab}:{experiment:Experiment}) {
  const [value,change]=useState(lab.start)
  const [step,seek]=useState(0)
  const {options,stages}=lab
  const result=lab.run(value,step)
  const last=stages.length-1
  return <section className="sim network-lab" aria-label={lab.question}>
    <h4>{lab.question}</h4>
    {Array.isArray(options)?
      <div className="net-input" role="group" aria-label={lab.input}>
        {options.map((name,i)=><button type="button" key={name} aria-pressed={value===i}
          onClick={()=>change(i)}>{name}</button>)}
      </div>:
      <label className="net-input">{lab.input}
        <input type="range" {...{min:options.min,max:options.max,step:options.step}}
          value={value} aria-valuetext={String(value)+options.unit}
          onChange={event=>change(event.target.valueAsNumber)}/>
        <b aria-hidden="true">{value}{options.unit}</b>
      </label>}
    <div className="net-board">
      {result.diagrams.map((diagram,i)=><DiagramView key={i} diagram={diagram}/>)}
    </div>
    <div className="net-phases" role="group" aria-label="Simulation stages">
      {stages.map((name,i)=><button key={name} type="button" onClick={()=>seek(i)}
        data-visited={i<=step} aria-current={i===step?'step':undefined}>{name}</button>)}
    </div>
    <div className="net-result" role="status" aria-atomic="true">
      <strong>{result.value}</strong> {result.detail}
    </div>
    <div className="sim-controls">
      <button type="button" className="button" disabled={!step} onClick={()=>seek(step-1)}>
        <ArrowLeft size={14}/>Back</button>
      <button type="button" className="button" onClick={()=>seek(step===last?0:step+1)}>
        {step===last?<><RotateCcw size={14}/>Replay</>:<>Next step<ArrowRight size={14}/></>}</button>
      <StepPlayback step={step} last={last} onStep={seek}/>
    </div>
  </section>
}
