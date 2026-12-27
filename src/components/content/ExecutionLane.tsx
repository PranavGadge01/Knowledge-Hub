import { bars, cells, line, stack, wires } from './experiments/Drawing'

export function StreamRoute({source,output,stage,terminal,limit,finished}:{
  source:number|null;output:number[];stage:number;terminal:string;limit:number;finished:boolean
}) {
  const accepted=source!==null&&source%2===0
  const filtered=source===null?'—':accepted?'pass':'reject'
  const limited=terminal==='forEach'
  return <div className="ex-display stream-route" data-reject={source!==null&&!accepted} aria-label="Stream stage" role="group">
    {cells([source??'—',filtered,source!==null&&stage>=2&&accepted?source*10:'—',
      ...(limited?[stage===3?'pass':output.length+' / '+limit]:[]),
      finished?'done':stage===0?'idle':output.length?output.join(', '):'request'],stage,
      ['Input','Even?','× 10',...(limited?['Limit']:[]),terminal])}
  </div>
}

export function CounterRoute({step,synchronized:locked,count}:{step:number;synchronized:boolean;count:number}) {
  const a=step>=1,b=step>=(locked?3:2)
  const wroteA=step>=(locked?2:3),wroteB=step===4
  const local=(read:boolean,wrote:boolean,n:number)=>wrote?'wrote '+(n+1):read?n+' + 1':'waiting'
  const transfer = (locked?['','read-a','write-a','read-b','write-b']:['','read-a','read-b','write-a','write-b'])[step]
  const stale = !locked && step===4
  return <div className="ex-display race-route" data-transfer={transfer} data-stale={stale} role="group" aria-label="Shared counter and worker snapshots">
    {cells([local(a,wroteA,0),count,local(b,wroteB,locked?1:0)],(locked?[1,0,1,2,1]:[1,0,2,1,1])[step],['Worker A','Shared','Worker B'])}
    <div className="race-transfer" key={transfer}>
      {!step?'Two increments pending':transfer.startsWith('read')?
        'Shared → '+transfer.at(-1)!.toUpperCase()+' · read '+count:
        transfer.at(-1)!.toUpperCase()+' → shared · '+(stale?'1 overwrites 1':'write '+count)}
    </div>
    {bars([['Writes',Number(wroteA)+Number(wroteB)],['Stored count',count]],2)}
  </div>
}

export function JdbcRoute({step,id,name}:{step:number;id:string;name?:string}) {
  return <div className="ex-display" role="group" aria-label="Active JDBC component">
    {cells(['open',step<1?'—':step===1?'id = ?':'id = '+id,step<3?'—':step===3?'before first':name?'on row':'empty'],Math.min(step,2),['Connection','Statement','Cursor'])}
    {step>=4&&line(name?[id,name]:['no match'],name?[0,1]:[],step<5?[]:[step===5?name?'StudentSummary':'null':name||'0 rows → null'])}
  </div>
}

export function WebRoute({step,architecture}:{step:number;architecture:boolean}) {
  const hops=architecture?[
    ['TCP · 8080','Connector'],['Connector','Engine'],['Host','/student-app'],
    ['/students','Wrapper'],['Wrapper','service()'],['Connector','HTTP response']
  ]:[
    ['URL','Host address'],['Browser','TCP / TLS'],['GET /students','Tomcat'],
    ['Tomcat','Servlet'],['Validated input','Service / DAO'],['HTTP response','Browser']
  ]
  const [from,to]=hops[step]
  return <div className="ex-display" role="group" aria-label="Request location">
    {architecture?stack(['Connector','Engine','Host','Context','Wrapper'],step===5?1:step+1,step===5?'responding':'routing'):null}
    {wires([from],[to],[0])}
  </div>
}

export function FilterRoute({step,allowed,failed}:{step:number;allowed:boolean;failed:boolean}) {
  const live=(allowed?[0,1,2,3,4,2,1]:[0,1,2,3,2,1])[step]
  const returning=step>(allowed?4:3)
  const response=!allowed&&step>=3?'redirect':allowed&&step>=4?failed?'exception':'render JSP':'pending'
  return <div className="ex-display" role="group" aria-label="Filter chain control">
    {stack(['Encoding','Logging','Access',allowed?'Controller':'Controller skipped'],live,returning?'returning':response==='pending'?'entering':response)}
    {cells([step?'UTF-8':'—',returning?'finished':step>=2?'timing':'—',response],returning?1:2,['Encoding','Log timer','Response'])}
  </div>
}
