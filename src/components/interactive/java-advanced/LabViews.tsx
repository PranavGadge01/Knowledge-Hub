import type { ReactNode } from 'react'

// Preserve the log as selectable plain text. Only changed records remount.
export function LabLog({children}:{children:ReactNode}) {
  const lines=typeof children==='string'?children.split('\n'):null
  return <pre className="lab-log" aria-live="polite">{lines?lines.map((line,i)=>
    <span key={i+':'+line}>{line}{i<lines.length-1?'\n':''}</span>):children}</pre>
}

export function Balances({working,committed}:{working:number[];committed:number[]}) {
  const max=Math.max(...working,...committed,1000)
  return <div className="account-comparison" role="group" aria-label="Transaction balances">
    <div><span>Account</span><b>Committed</b><b>In transaction</b></div>
    {working.map((amount,i)=>{
      const delta=amount-committed[i]
      return <div key={i}>
        <strong>{i?'B':'A'}</strong>
        {[committed[i],amount].map((value,col)=><div key={col}>
          <span>₹{value}{col===1 && delta!==0 && <em key={delta}>{delta>0?'+':''}{delta}</em>}</span>
          <div className="balance-scale"><i style={{width:100*value/max+'%'}}/></div>
        </div>)}
      </div>
    })}
  </div>
}

export function ResponseBuffer({body,committed}:{body:string;committed:boolean}) {
  return <div className="response-buffer" data-sent={committed}>
    <div><small>Server buffer</small><small>Client</small></div>
    <div className="buffer-track"><b>{body.length} {body.length===1?'unit':'units'}</b></div>
    <span>{committed?'Headers locked · subsequent writes append to the body':'Headers editable · body measured in UTF-16 units'}</span>
  </div>
}

export function RefreshRoute({redirect,last,saved,refresh}:{redirect:boolean;last:string;saved:number;refresh:number}){
  const path=last==='none'?['Form','POST','Response']:refresh ? ['Refresh',last,last==='GET'?'Read only':'Write again']:
    redirect?['POST','303','GET']:['POST','200','Page']
  return <div className="request-path" aria-label="Browser history" role="group" data-pending={last==='none'}>
    {path.map((label,i)=><span key={[i,saved,refresh].join('-')}>{label}</span>)}
  </div>
}

export function FetchMap({count,accessed,initialized,queries}:{count:number;accessed:number;initialized:number;queries:number}) {
  return <div className="fetch-map">
    <div><b>Department collections</b><strong>{queries} SQL {queries===1?'query':'queries'}</strong></div>
    <ol>{Array.from({length:count},(_,i)=><li key={i} data-loaded={i<initialized} data-read={i<accessed}>
      <b>D{i+1}</b><small>{i<accessed?'Read':i<initialized?'Ready':'Lazy'}</small>
    </li>)}</ol>
  </div>
}

export function VersionRow({version,a,b,name}:{version:number;a:number|null;b:number|null;name:string}) {
  return <div className="row-versions" aria-label="Version comparison" role="group">
    {([['Editor A',a],['Row 101',version],['Editor B',b]] as const).map(([label,value],i)=>{
      const stale=value!==null&&value!==version
      return <div key={label} data-stale={stale}>
        <small>{label}</small><b key={value}>{value===null?'—':'v'+value}</b>
        <span>{i===1?name:value===null?'Not loaded':stale?'Stale':'Matches'}</span>
      </div>
    })}
  </div>
}
