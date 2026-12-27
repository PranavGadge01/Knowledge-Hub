import { useState } from 'react'
import { outcome } from './Drawing'

// Plot one call per circle. The labels explicitly distinguish this illustrative
// threshold from JVM policy.
export function HotMethod({calls}:{calls:number}){
  return <div className="machine jit-machine">
    <div className="m-key"><span>Interpreter · {Math.min(calls,5)}</span><span>Compiled · {Math.max(0,calls-5)}</span></div>
    <svg viewBox="0 0 312 78" role="img" aria-label={calls+' invocations, compile after call five in this model'}>
      <path d="M14 20H114C128 20 126 54 140 54H298" stroke="var(--strong-line)" fill="none" strokeWidth="2"/>
      {Array.from({length:12},(_,i)=>
        <g key={i} transform={'translate('+(14+i*25.5)+' '+(i<5?20:54)+')'}>
          <circle r="11" fill={i<calls?(i<5?'var(--brand-blue)':'var(--success)'):'var(--rail)'} stroke="var(--line)"/>
          <text textAnchor="middle" y="4" fontSize="11" fill={i<calls?'white':'var(--muted)'}>{i+1}</text>
        </g>)}
      <text x="161" y="23" fill="var(--muted)" fontSize="12">New entry point ↓</text>
      <text x="16" y="58" fill="var(--muted)" fontSize="12">Profile calls</text>
    </svg>
  </div>
}

export function ShiftRegister({distance}:{distance:number}){
  return <div className="machine shift-register">
    <div className="m-key"><span>Low 16 bits</span><span>← {distance} places</span></div>
    <div className="shift-track">
      {Array.from({length:16},(_,i)=><span key={i} data-fill={i>=16-distance}>0</span>)}
      {[0,2].map(bit=><b key={bit} style={{right:((distance+bit)*100/16)+'%'}}>1</b>)}
    </div>
    <small>Weight of each set bit · {2**(distance+2)} + {2**distance}</small>
  </div>
}

export function AliasHeap({target,phase}:{target:number;phase?:number}){
  const [name,setName]=useState('Neha')
  const linked=phase===undefined?target:[2,0,0,1][phase]
  const a=phase===undefined?(target===0?name:'Amit'):phase>=2?'Neha':'Amit'
  const b=phase===undefined?name:'Ada'
  return <div className="machine">
    <div className="m-key"><span>Local variables</span><span>Heap objects</span></div>
    <svg viewBox="0 0 310 114" role="img" aria-label={'a reaches Student A named '+a+'. '+(linked===2?'b has no target.':'b reaches '+(linked?'Student B':'Student A'))}>
      {[0,1].map(i=><g key={i} transform={'translate(0 '+(i*58)+')'}>
        <rect x="1" y="9" rx="8" width="66" height="35" fill="var(--rail)" stroke="var(--strong-line)"/>
        <text x="34" y="31" textAnchor="middle" fontSize="14" fill="var(--ink)">{i?'b':'a'}</text>
        <rect x="162" y="3" width="146" height="48" rx="7" fill={i&&linked!==1?'transparent':'var(--accent-soft)'} stroke={i&&linked!==1?'var(--line)':'var(--accent)'} strokeDasharray={i&&linked!==1?'4 4':undefined}/>
        {i&&linked!==1?<text x="235" y="31" fill="var(--muted)" fontSize="12" textAnchor="middle">unallocated</text>:
          <><text x="173" y="21" fill="var(--accent-strong)" fontWeight="650" fontSize="12">Student {i?'B':'A'}</text>
          <text x="173" y="40" fill="var(--ink)" fontSize="13" key={i?b:a}>name = {i?b:a}</text></>}
      </g>)}
      <path d="M67 24H159m-7 -4 7 4 -7 4" stroke="var(--accent)" strokeWidth="2" fill="none"/>
      {linked===2?<text x="90" y="89" fill="var(--muted)" fontSize="13">{phase===0?'unset':'null'}</text>:
        <path key={linked} className="m-draw" pathLength="1" d={linked?'M67 85H159m-7 -4 7 4 -7 4':'M67 85C124 85 110 34 159 34m-7 -4 7 4 -7 4'} stroke="var(--success)" fill="none" strokeWidth="2"/>}
    </svg>
    {phase===undefined&&<>
      <label>Write b.name
        <select value={name} onChange={e=>setName(e.target.value)} disabled={linked===2}>
          {['Neha','Ada','Leena'].map(n=><option key={n}>{n}</option>)}
        </select>
      </label>
      {outcome([ 'a.name also reads '+a+' because a and b reach the same object.','Only B changes. a still sees Amit.','Writing through null would throw NullPointerException.'][target],target===2)}
    </>}
  </div>
}

export function Roots({isolated}:{isolated:boolean}){
  const [bridge,setBridge]=useState(false)
  return <div className="machine">
    <svg viewBox="0 0 316 142" role="img" aria-label={bridge?'A root reaches all five objects.':'The root reaches A, B and C. The D and E cycle has no root.'}>
      <g fill="none" stroke="var(--accent)" strokeWidth="2">
        <path d="M45 63L91 35m-9 -1 9 1 -3 8M45 80L91 106m-3 -8 3 8 -9 1M125 27H169m-7 -4 7 4 -7 4"/>
        <path stroke={bridge?'var(--accent)':'var(--muted)'} d="M264 44Q244 70 264 97m-7 -3 7 3 0 -8M285 97Q305 71 285 44m8 4 -8 -4 0 8"/>
        {bridge&&<path className="m-draw" pathLength="1" d="M204 27H255m-8 -4 8 4 -8 4"/>}
      </g>
      {['Root','A','B','C','D','E'].map((name,i)=>{
        const live=i<4||bridge
        const marked=isolated?i>3:i<4
        return <g key={name} transform={'translate('+[25,108,108,186,274,274][i]+' '+[71,27,114,27,27,114][i]+')'}>
          <circle r={i?18:22} fill={live?'var(--accent-soft)':'var(--rail)'} stroke={live?'var(--accent)':'var(--muted)'} strokeWidth={marked?3:1}/>
          <text y="4" fontSize="13" textAnchor="middle" fill="var(--ink)">{name}</text>
        </g>
      })}
    </svg>
    <label><input type="checkbox" checked={bridge} onChange={e=>setBridge(e.target.checked)}/> Add a reference from C to D</label>
    <small aria-live="polite">{bridge?'All five objects are now reachable through the root.':'Only A, B and C survive a tracing collection in this model.'}</small>
  </div>
}

export function BufferView({phase}:{phase:number}){
  const pos=[0,3,0,1,3,0][phase],limit=phase>=2&&phase<=4?3:8
  return <div className="machine">
    <div className="m-key"><span>position {pos}</span><span>limit {limit}</span></div>
    <div className="buffer-map">
      {['A','B','C','·','·','·','·','·'].map((ch,i)=><div key={i} data-access={i>=pos&&i<limit} data-locked={i>=limit}>{phase?ch:'·'}</div>)}
      <i style={{left:pos*12.5+'%'}}/><b style={{left:limit*12.5+'%'}}/>
    </div>
    <small>{limit-pos} remaining · {limit===3?'read mode':'write mode'} · capacity 8</small>
  </div>
}

export function BucketMap({power}:{power:number}){
  const size=8<<power
  const [key,setKey]=useState('FB')
  const hash=key.charCodeAt(0)*31+key.charCodeAt(1)
  const index=hash&(size-1)
  return <div className="machine">
    <label>String key<select value={key} onChange={e=>setKey(e.target.value)}>
      <option>FB</option><option>Ea</option><option>Fa</option>
    </select></label>
    <div className="bucket-map">{Array.from({length:size},(_,i)=>
      <span key={i} data-hit={index===i}>{i}</span>)}</div>
    {outcome(hash+' & '+(size-1)+' = '+index+'. '+(key==='Fa'?'A different hash changes the low bits.':'FB and Ea both hash to 2236. equals must distinguish them.'))}
  </div>
}
