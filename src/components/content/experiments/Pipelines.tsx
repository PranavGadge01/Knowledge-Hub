import { useState } from 'react'
import { outcome } from './Drawing'

export function ReductionTree({seed,step=3}:{seed:number;step?:number}){
  const rows=[[3,7,11,15].map(v=>v+seed),[10+2*seed,26+2*seed],[36+4*seed]]
  return <div className="machine">
    <svg viewBox="0 0 328 166" role="img" aria-label={'Four partitions with seed '+seed+', total '+rows[2][0]}>
      {[0,1,2,3].map(i=><text key={i} x={41+82*i} y="14" textAnchor="middle" fontSize="12" fill="var(--muted)">{2*i+1} + {2*i+2}</text>)}
      {rows.map((row,j)=><g key={j} opacity={step>j?1:.28}>{row.map((v,i)=>{
        const col=328/row.length,x=col*(i+.5),y=42+j*52
        return <g key={i}>
          {j<2&&<path stroke={step>j+1?'var(--accent)':'var(--strong-line)'} strokeWidth="2" d={'M'+x+' '+(y+15)+' l'+(i%2?-col/2:col/2)+' 23'} fill="none"/>}
          <rect x={x-31} y={y-15} width="62" height="30" rx="7" fill={j===2?'var(--brand-blue)':'var(--accent-soft)'} stroke="var(--accent)"/>
          <text key={v} className="sum-result" style={{animationDelay:j*155+'ms'}} x={x} y={y+5} textAnchor="middle" fill={j===2?'white':'var(--ink)'} fontWeight="650" fontSize="15">{step>j?v:'?'}</text>
        </g>
      })}</g>)}
    </svg>
  </div>
}

export function Monitor({phase}:{phase:number}){
  const held=phase===0||phase>=4
  const producer=phase===2
  const waiting=phase===1
  return <div className="machine">
    <div className="monitor-room">
      <span data-own={producer}>Producer</span>
      <div className="monitor-lock" data-held={held||producer}>
        <i style={{left:held?'90%':producer?'10%':'50%'}}/>
        <strong>{held?'Consumer owns lock':producer?'Producer owns lock':'Unlocked'}</strong>
      </div>
      <span data-own={held}>Consumer</span>
    </div>
    <div className="m-key"><span>Buffer · {phase>=2&&phase<5?'1 item':'empty'}</span><span>{waiting?'Consumer waiting':phase===2||phase===3?'Consumer competing':phase===5?'Item removed':'Check condition'}</span></div>
  </div>
}

export function Cursor({position}:{position:number}){
  return <div className="machine cursor-data">
    <div className="cursor-index">
      <i style={{transform:'translateY('+position*100+'%)'}}>▶</i>
      <span>Before first</span>
      <span data-active={position===1}><b>id · 7</b><b>name · Amit</b></span>
      <span>After last</span>
    </div>
    <small>getString("name") → {position===1?'Amit':'no current row'}</small>
  </div>
}

export function ServletRoute({request}:{request:number}){
  const parts=['localhost',request===1?'/other':'/student-app',request===2?'/help':'/students']
  const stop=request===1?1:request===2?2:3
  return <div className="machine">
    <div className="http-path">{parts.map((part,i)=><div key={i} data-phase={i===stop?'miss':i<stop?'match':'skip'}>
      <small>{['Host','Context','Wrapper'][i]}</small>
      <b>{part}</b>
      <span>{i===stop?'× missing':i<stop?'✓ matched':'skipped'}</span>
    </div>)}</div>
    <small>{stop===3?'StudentServlet.doGet(request, response)':'404 · no servlet call'}</small>
  </div>
}

export function Dispatch({mode}:{mode:number}){
  return <div className="machine">
    <div className="dispatch-lanes">
      <span>Browser</span><span>Filter</span><span>Controller</span><span>JSP</span>
      <svg viewBox="0 0 320 90" aria-hidden="true">
        <g fill="none" strokeWidth="2">
          {[40,120,200,280].map(x=><path key={x} stroke="var(--line)" strokeDasharray="4 4" d={'M'+x+' 0v90'}/>)}
          <path key={mode} pathLength="1" className="m-draw" stroke="var(--accent)" d={['M40 12H120V26H200V58H280m-7 -4 7 4 -7 4','M40 12H120V26H200V46H40m7 -4 -7 4 7 4','M40 12H120V46H40m7 -4 -7 4 7 4'][mode]}/>
          {mode===1&&<path className="m-draw" pathLength="1" d="M40 78H120m-7 -4 7 4 -7 4" stroke="var(--success)"/>}
        </g>
        <g fontSize="12" fill="var(--ink)"><text x="48" y="26">R1</text><text x={mode?54:211} y={mode?61:50}>{['students','302','403'][mode]}</text>
          {mode===1&&<text x="130" y="82">R2 · no attributes</text>}</g>
      </svg>
    </div>
  </div>
}

export function Transaction({stage}:{stage:number}){
  return <div className="machine">
    <div className="tx-grid">
      <section><small>Session</small><b>score = 90</b><span>Java object</span></section>
      <section data-changed={stage===0}><small>Pending SQL</small><b>{stage===0?'UPDATE':'—'}</b><span>{['Flushed','Committed','Rolled back'][stage]}</span></section>
      <section data-changed={stage===1}><small>Committed row</small><b key={stage}>{stage===1?'90':'70'}</b><span>Database</span></section>
    </div>
  </div>
}

export function Mediation({first}:{first:number}){
  const [direct,pin]=useState(false)
  const version=direct?'3.0':first?'2.0':'1.0'
  return <div className="machine">
    <svg viewBox="0 0 320 154" role="img" aria-label={'Garage resolves Parser '+version}>
      <g fill="none" stroke="var(--strong-line)" strokeWidth="2">
        {[0,1].map(i=><path key={i} d={'M160 29V39H'+(64+i*192)+'V122'} stroke={!direct&&i===first?'var(--accent)':undefined}/>)}
        {direct&&<path className="m-draw" d="M160 30V79" pathLength="1" stroke="var(--accent)"/>}
      </g>
      <rect x="119" y="2" width="82" height="28" fill="var(--rail)" stroke="var(--strong-line)" rx="7"/>
      <text x="160" y="21" textAnchor="middle" fill="var(--ink)" fontSize="13">Garage</text>
      {[0,1].map(i=><g key={i} transform={'translate('+(64+i*192)+' 0)'}>
        <rect x="-48" width="96" y="54" height="29" rx="7" fill="var(--rail)" stroke="var(--strong-line)"/>
        <text y="73" textAnchor="middle" fill="var(--ink)" fontSize="13">{i===first?'1st':'2nd'} · Library {i?'B':'A'}</text>
        <rect x="-49" width="98" y="110" height="31" rx="7" fill={!direct&&first===i?'var(--accent-soft)':'var(--rail)'} stroke={!direct&&first===i?'var(--accent)':'var(--line)'}/>
        <text y="130" textAnchor="middle" fill="var(--ink)" fontSize="13" textDecoration={!direct&&i===first?'none':'line-through'}>Parser {i?'2.0':'1.0'}</text>
      </g>)}
      {direct&&<g><rect x="119" width="82" y="76" height="28" rx="7" fill="var(--brand-blue)"/><text x="160" y="94" textAnchor="middle" fill="white" fontSize="13">Parser 3.0</text></g>}
    </svg>
    <label><input type="checkbox" checked={direct} onChange={e=>pin(e.target.checked)}/> Declare Parser 3.0 directly</label>
    {outcome('Parser '+version+(direct?' wins at depth 1. The other versions are both at depth 2.':' wins at depth 2 by declaration order.'))}
  </div>
}
