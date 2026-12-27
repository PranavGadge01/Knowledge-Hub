import { useState } from 'react'
import { StepPlayback } from '../../content/StepPlayback'

export function ThreadReplies({safe,step}:{safe:boolean;step:number}) {
  return <div className="reply-grid" role="group" aria-label="Request and response pairs">
    {['Asha','Ben'].map((name,i) => {
      const sent = step>=i+3
      const stored = step>i
      const reply = safe || step<2 ? name : 'Ben'
      return <div key={name} data-conflict={sent && reply!==name}>
        <span>{i?'B':'A'} · {name}</span>
        <span key={stored?reply:'idle'}>{stored?(safe?'Local':'Field')+' · '+reply:'Waiting'}</span>
        <b key={String(sent)}>{!sent?'No reply':reply===name?'✓ '+reply:'Wrong user · '+reply}</b>
      </div>
    })}
  </div>
}

export function ServletCalls({state,requests}:{state:string;requests:number}) {
  const count = [state==='unloaded'?0:1,requests,state==='destroyed'?1:0]
  return <div className="method-count" role="group" aria-label="Calls on instance 1">
    {['init()', 'service()', 'destroy()'].map((name,i)=>
      <div key={name} data-used={count[i]>0}><code>{name}</code><b key={count[i]}>× {count[i]}</b></div>)}
  </div>
}

export function DispatchPath({mode,done,committed}:{mode:string;done:boolean;committed:boolean}) {
  const blocked = committed && mode!=='include'
  const path = !done ? ['R1','Caller','Waiting'] : blocked ? ['R1','Flushed','Blocked'] :
    mode==='redirect' ? ['R1','303','R2 · GET'] :
    mode==='forward' ? ['R1','Forward','Target'] : ['Caller','Fragment','Caller']
  return <div className="request-path" role="group" aria-label="Dispatch path" data-pending={!done}>
    {path.map((name,i)=><span key={i+'-'+done} data-stop={i===2 && blocked && done}>{name}</span>)}
  </div>
}

export function ScopeBands({values}:{values:string[]}) {
  return <dl className="scope-bands">
    {['Page','Request','Session','Application'].map((name,i)=>
      <div key={name} data-live={!!values[i]}>
        <dt>{name}</dt><dd>{values[i]||'empty'}<i style={{width:values[i]?(i+1)*25+'%':'0%'}}/></dd>
      </div>)}
  </dl>
}

export function IdleClock({elapsed}:{elapsed:number|null}) {
  return <div className="idle-clock">
    <span>{elapsed===null?'No active session':(30-elapsed)+' min until expiry'}</span>
    <div aria-hidden="true">{[0,10,20].map(n=><i key={n} data-used={elapsed!==null && elapsed<=n}/>)}</div>
  </div>
}

const phases = [
  ['Student.jsp', '<h1>${student.name}</h1>', 'The template is still source text.'],
  ['Student_jsp.java', 'class Student_jsp extends HttpJspBase', 'The container generates servlet source. The class name here is illustrative.'],
  ['Student_jsp.class', 'jspInit()', 'The compiled servlet initializes once per instance.'],
  ['HTTP response', '<h1>Ana</h1>', 'The same instance can render another request without recompiling.'],
  ['Instance unloaded', 'jspDestroy()', 'This instance no longer handles requests.'],
]

export function JspLifecycle() {
  const [stage, setStage] = useState(0)
  const [repeat, setRepeat] = useState(0)
  const [file, code, detail] = phases[stage]
  function move(to:number) {
    setStage(to)
    if (to<3) setRepeat(0)
  }
  return <>
    <ol className="jsp-strip" aria-label="JSP translation stages">
      {['Template','Translate','Initialize','Render','Unload'].map((label,i)=>
        <li key={label}><button aria-current={stage===i?'step':undefined} onClick={()=>move(i)}>{label}</button></li>)}
    </ol>
    <div className="artifact-preview">
      <small>{file}</small>
      <code key={stage+'-'+repeat}>{stage===3 && repeat%2 ? '<h1>Ben</h1>' : code}</code>
      <p>{detail}</p>
    </div>
    <div className="lab-controls">
      <button onClick={()=>move(stage-1)} disabled={stage===0}>Previous</button>
      <button onClick={()=>move(stage+1)} disabled={stage===4}>Next step</button>
      <StepPlayback step={stage} last={4} onStep={move}/>
      <button onClick={()=>move(0)}>Reset</button>
    </div>
    {stage===3 && <button onClick={()=>setRepeat(n=>n+1)}>Render another request</button>}
    <ServletCallsForJsp stage={stage} requests={repeat}/>
    <p>A declaration becomes a class member. Scriptlet code runs inside the request method.</p>
  </>
}

function ServletCallsForJsp({stage,requests}:{stage:number;requests:number}) {
  return <p className="lab-status" role="status">
    {stage>=2?'Compiled once':'Awaiting compilation'} · _jspService(request,response) × {stage>=3?requests+1:0}
  </p>
}

const lookups = {
  '101': {label:'101 · enrolled', status:'200 OK', result:'Student 101', reached:3},
  '999': {label:'999 · unknown', status:'404 Not Found', result:'No matching student', reached:3},
  'abc': {label:'abc · invalid', status:'400 Bad Request', result:'Expected a numeric ID', reached:2},
  offline: {label:'101 · server offline', status:'No HTTP response', result:'Connection failed', reached:1},
}

export function ClientLookup() {
  const [choice,choose]=useState<keyof typeof lookups>('101')
  const [step,move]=useState(0)
  const {reached,status,result}=lookups[choice]
  const id=choice==='offline'?'101':choice
  const last=reached+1
  const finished=step===last
  const message=step===0?'The browser has a student ID. No request has left the page.':
    finished?result:step===1?'The browser tries to send a GET request to the application.':
    step===2?reached===2?'The servlet rejects the ID before calling the service.':'The servlet validates the numeric ID and calls the service.':
    choice==='999'?'The DAO finds no matching row.':'The DAO maps the row to a Student object.'
  return <>
    <label>Student search
      <select value={choice} onChange={e=>{choose(e.target.value as keyof typeof lookups);move(0)}}>
        {Object.entries(lookups).map(([key,entry])=><option value={key} key={key}>{entry.label}</option>)}
      </select>
    </label>
    <div className="lookup-route" role="group" aria-label="Request participants">
      {['Browser','Servlet','Database'].map((name,i)=>{
        const current=finished?i===0:step===i+1
        const skipped=finished&&i>=reached
        return <div key={name} data-current={current} data-skip={skipped}>
          <strong>{name}</strong>
          <small>{i===0?finished?'Result':'ID '+id:skipped?'Not reached':step<=i?'Waiting':
            i===1?reached===2?'Rejected':'Valid ID':choice==='999'?'0 rows':'1 row'}</small>
        </div>
      })}
    </div>
    <div className="artifact-preview" role="status">
      <code key={step}>{finished?status:step===0?'Search form':'GET /students?id='+id}</code>
      <p>{message}</p>
    </div>
    <div className="lab-controls">
      <button disabled={!step} onClick={()=>move(step-1)}>Back</button>
      <button disabled={finished} onClick={()=>move(step+1)}>{!step?'Send request':step===reached?'Show result':'Next step'}</button>
      <StepPlayback step={step} last={last} onStep={move}/>
      <button onClick={()=>move(0)}>Reset</button>
    </div>
  </>
}
