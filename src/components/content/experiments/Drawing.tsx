import type { ReactNode } from 'react'

export type Experiment = readonly [
  question:string,
  control:readonly string[] | {min:number;max:number;start:number;unit?:string},
  draw:(value:number,step:number)=>ReactNode
]
export type Experiments=Record<string,Experiment>
export const range=(min:number,max:number,start:number,unit?:string)=>({min,max,start,unit})

// Drawing primitives use ordinary text for values, keeping the model readable
// with zoom, keyboard controls, reduced motion and without a GPU.
export function cells(values:readonly (string|number)[],active:number|number[]=-1,labels?:readonly string[]) {
  return <div className="ex-cells">{values.map((v,i)=>
    <div data-lit={Array.isArray(active)?active.includes(i):active===i} key={i}>
      {labels && <small>{labels[i]}</small>}<b key={v}>{v}</b>
    </div>)}</div>
}

export function bars(rows:[string,number,string?][],max:number) {
  return <div className="ex-bars">{rows.map(([name,value,unit],i)=>
    <div key={name+i}><span>{name}</span><i><b style={{width:Math.min(100,Math.max(0,value/max*100))+'%'}}/></i><strong>{value}{unit}</strong></div>)}</div>
}

export function outcome(text:ReactNode,failed=false) {
  return <div className="ex-verdict" data-error={failed}>{text}</div>
}

export function bits(n:number,length=8,emphasize=0) {
  const digits=(n>>>0).toString(2).padStart(length,'0').slice(-length)
  return <div className="ex-bits" aria-label={digits}>{Array.from(digits,(v,i)=>
    <span key={i} data-on={v==='1'} data-mark={i<emphasize}><b key={v}>{v}</b></span>)}</div>
}

// A reference has exactly one target. A null endpoint is a visibly cut link.
export function wires(left:string[],right:string[],targets:number[],lit=-1) {
  return <div className="ex-wires">
    <div>{left.map((name,i)=><span key={i} data-lit={i===lit}>{name}</span>)}</div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {targets.map((to,i)=>{
        const y=(i+.5)*100/left.length, end=to<0?y:(to+.5)*100/right.length
        return <g key={i+'-'+to+'-'+(i===lit)} data-cut={to<0} data-focus={lit<0||lit===i}>
          <path d={to<0?'M0 '+y+' H38':'M0 '+y+' C48 '+y+' 52 '+end+' 96 '+end} pathLength="1"/>
          <path d={to<0?'M35 '+(y-5)+' l9 10 m0 -10 l-9 10':'M87 '+(end-5)+' l10 5 -10 5'}/>
        </g>
      })}
    </svg>
    <div>{right.map((name,i)=><span key={i} data-lit={targets.includes(i)}>{name}</span>)}</div>
  </div>
}

export function stack(frames:string[],live:number,tag='Current call') {
  return <div className="ex-stack">{frames.map((name,i)=>
    <div key={i} data-live={i<live} data-top={i+1===live}>
      <span>{name}</span><small>{i+1===live?tag:i<live?'waiting':'outside stack'}</small>
    </div>)}</div>
}

export function line(values:(number|string)[],selected:number[],result:(number|string)[]) {
  return <div className="ex-funnel">
    <div>{values.map((v,i)=><b key={i} data-pass={selected.includes(i)}>{v}</b>)}</div>
    <span aria-hidden="true">↓</span>
    <div>{result.length?result.map((v,i)=><b key={i+':'+v}>{v}</b>):<i>∅</i>}</div>
  </div>
}
