import { useState } from 'react'
import './trace-views.css'

export function ListWalk({nodes,target}:{nodes:string[];target:number}){
  const head=target<Math.floor(nodes.length/2)
  const order=head?nodes.slice(0,target+1):nodes.slice(target).reverse()
  return <div className="walk-nodes" aria-label="Traversal from the nearer end" role="group">
    {nodes.map((name,i)=>{
      const visit=order.indexOf(name)
      return <div key={name} data-visit={visit>=0} aria-current={i===target?'step':undefined}>
        <small>{i===0?'Head':i===nodes.length-1?'Tail':'Node'} · {i}</small>
        <b>{name}</b>
        <span key={target} style={{animationDelay:Math.max(0,visit)*350+'ms'}}>
          {i===target?'Found':visit<0?'—':head?'next →':'← prev'}
        </span>
      </div>
    })}
  </div>
}

export function HashSlots({buckets}:{buckets:string[][]}){
  const [key,choose]=useState('E')
  const destination=buckets.findIndex(group=>group.includes(key))
  const group=buckets[destination]
  return <div className="hash-slots">
    <div className="concept-actions" role="group" aria-label="Trace a key">
      {buckets.flat().sort().map(k=><button key={k} aria-pressed={key===k} onClick={()=>choose(k)}>{k}</button>)}
    </div>
    <div className="hash-table">
      {buckets.map((b,i)=><div key={i} data-hit={i===destination}>
        <small>[{i}]</small><b key={b.join()}>{b.length?b.join(' → '):'∅'}</b>
      </div>)}
    </div>
    <div role="status">{key} · {key.charCodeAt(0)} &amp; {buckets.length-1} = {destination} · {group.length===1?'sole entry':'shares a chain with '+group.filter(k=>k!==key).join(', ')}</div>
  </div>
}

export function CpuHistory({jobs,timeline,step}:{jobs:string[];timeline:string[];step:number}){
  const start=Math.max(0,step-7)
  const ticks=Array.from({length:8},(_,i)=>start+i)
  return <div className="cpu-history" role="group" aria-label="CPU ownership by tick">
    <div><span>Tick</span>{ticks.map(t=><small key={t}>{t+1}</small>)}</div>
    {jobs.map(job=><div key={job}><b>{job}</b>
      {ticks.map(t=>{
        const selected=t<=step&&timeline[t%timeline.length][0]===job
        return <span key={t} data-busy={selected} aria-current={selected&&t===step?'step':undefined}>{selected?job:'·'}</span>
      })}
    </div>)}
  </div>
}

export function FutureGraph({failed,recover}:{failed:boolean;recover:boolean}){
  const ending=failed?recover?'Fallback report':'CompletionException':'Report · 3 orders'
  return <div className="future-graph" data-error={failed} data-recovered={failed&&recover}>
    <div><b>loadCustomer · C-17</b><small>↓ thenCompose</small>
      <b key={String(failed)} className="order-result">loadOrders · {failed?'failed':'3 orders'}</b></div>
    <div><b>profileFuture</b><small>Independent result</small></div>
    <svg aria-hidden="true" viewBox="0 0 320 32" preserveAspectRatio="none">
      <path d="M80 0 V7 Q80 16 90 16 H150 Q160 16 160 26 V32"/>
      <path d="M240 0 V7 Q240 16 230 16 H170 Q160 16 160 26 V32"/>
    </svg>
    <div><b>thenCombine · {failed?'report function skipped':'merge orders + profile'}</b>
      <small>{recover?failed?'↓ exceptionally handles failure':'↓ exceptionally bypassed':'↓ no recovery handler'}</small>
      <b className="join-result" key={ending}>join() · {ending}</b>
    </div>
  </div>
}
