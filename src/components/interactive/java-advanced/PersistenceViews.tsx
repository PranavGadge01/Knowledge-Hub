import { useState } from 'react'
import { Action, SimulationShell } from '../java-core-next/controls'
import { StepPlayback } from '../../content/StepPlayback'
import { entityAction, initialEntity, type EntityAction } from './hibernate-model'

const insert: EntityAction[] = ['create','begin','persist','flush','commit']
const guides: Record<string, EntityAction[]> = {
  lifecycle: [...insert,'detach','find'],
  'persist-merge': [...insert,'detach','modify','begin','merge','modify','commit'],
  'flush-commit': ['create','begin','persist','flush','rollback'],
}

// Recompute each guided snapshot with the same reducer used by the free-form workbench.
export function useEntityTrace(mode:string) {
  const path=guides[mode] ?? insert
  const [model,setModel]=useState(initialEntity)
  const [step,setStep]=useState<number|null>(0)
  function jump(n:number) {
    setModel(path.slice(0,n).reduce(entityAction,initialEntity()))
    setStep(n)
  }
  function dispatch(action:EntityAction) {
    setModel(current=>entityAction(current,action))
    setStep(null)
  }
  const controls=<div className="guided-run">
    {step===null ? <button onClick={()=>jump(0)}>Restart guided example</button> : <>
      <div className="lab-controls">
        <button disabled={!step} onClick={()=>jump(step-1)}>Previous operation</button>
        <button disabled={step===path.length} onClick={()=>jump(step+1)}>
          {step===path.length?'Trace complete':'Next · '+path[step]}
        </button>
        <StepPlayback step={step} last={path.length} onStep={jump}/>
      </div>
      <div className="trace-scale">
        <progress className="meter" aria-label="Guided operations" value={step} max={path.length}/>
        <span>{step} / {path.length}{step>0?' · '+path[step-1]:''}</span>
      </div>
    </>}
  </div>
  return {model,controls,dispatch}
}

export function AssociationLines({owner,inverse,linked,target}:{owner:boolean;inverse:boolean;linked:boolean;target:string}) {
  const lines = [['Owner', owner,'→'],['Inverse',inverse,'←'],['Stored',linked,'→']] as const
  return <div className="relation-map" role="group" aria-label="Java references and stored link">
    <b>Student#101</b>
    <div>{lines.map(([name,present,arrow])=>
      <div key={name} data-linked={present}>
        <small>{name}</small><i aria-hidden="true"/><span>{present?arrow:'—'}</span>
        <span className="sr-only">{present?'Linked':'No link'}</span>
      </div>)}</div>
    <b>{target}</b>
  </div>
}

type Lookup={context:number;current:number|null;previous:number|null;queries:number;event:'start'|'clear'|'session'|'hit'|'load'|'query';step:number}
const start:Lookup={context:1,current:null,previous:null,queries:0,event:'start',step:0}

export function IdentityLookup({identity}:{identity:boolean}) {
  const [s,set]=useState(start)
  const active=s.current!==null
  const ref=(n:number|null)=>n===null?'—':'A'+n
  function find(hql:boolean) {
    set({...s, previous:s.current??s.previous, current:s.context, queries:s.queries+Number(hql||!active),
      event:hql?'query':active?'hit':'load',step:s.step+1})
  }
  function clear(event:'clear'|'session') {
    set({...s,context:s.context+1,previous:s.current??s.previous,current:null,event,step:s.step+1})
  }
  const messages={
    start:'Find Student 101 twice to compare the returned references.',
    hit:'find returns SAME object '+ref(s.current)+' from the context. No SELECT.',
    load:'SELECT row 101. Create managed object '+ref(s.current)+'.',
    query:'HQL executes SELECT. The result resolves to '+ref(s.current)+' in this context.',
    clear:'clear detaches managed objects. The next find must load the row again.',
    session:'New Session, empty context. An earlier reference belongs to the previous Session.',
  }
  return <SimulationShell title="Persistence-context identity and cache boundaries"
    instruction={identity?'Compare Java references for the same Student before and after clearing the Session.':'Compare find with an HQL query. Watch when each one reaches the database.'} className="advanced-lab">
    <div className="lab-controls">
      <Action onClick={()=>find(false)}>Find Student 101</Action>
      <Action onClick={()=>find(true)}>Run HQL selecting 101</Action>
      <Action onClick={()=>clear('clear')}>Clear context</Action>
      <Action onClick={()=>clear('session')}>New Session</Action>
      <Action onClick={()=>set(start)}>Reset</Action>
    </div>
    {identity ? <div className="identity-check">
      <span>Previous <b>{ref(s.previous)}</b></span>
      <strong key={s.step}>{!active || s.previous===null?'Compare':s.previous===s.current?'Same object':'New object'}</strong>
      <span>Current <b>{ref(s.current)}</b></span>
    </div> :
      <div className="request-path" key={s.step} data-pending={!active}>
        <span>{s.event==='query'?'HQL':active?'find()':'Ready'}</span>
        <span>{s.event==='hit'?'Context hit':active?'SQL':'Context'}</span>
        <span>{active?ref(s.current):'Empty'}</span>
      </div>}
    <div className="batch-tally"><span>Student#101 · {ref(s.current)}</span><span>SQL executed <b key={s.queries}>{s.queries}</b></span></div>
    <p className="lab-status" role="status">{messages[s.event]}</p>
    <p>Second-level cache is disabled here. It can share state across sessions for configured entities or regions. A query cache stores result information and needs invalidation.</p>
  </SimulationShell>
}
