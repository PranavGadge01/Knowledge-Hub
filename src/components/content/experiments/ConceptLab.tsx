import { useState, type ReactNode } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { cells, line, stack, wires } from './Drawing'
import './concept-lab.css'

function Lab({title,children,result}:{title:string;children:ReactNode;result:ReactNode}) {
  return <figure className="diagram concept-lab" aria-label={title}>
    <figcaption>{title}</figcaption>
    {children}
    <div role="status">{result}</div>
  </figure>
}

function Choices({options,value,set,label}:{options:string[];value:number;set:(n:number)=>void;label:string}) {
  return <div className="concept-actions" role="group" aria-label={label}>
    {options.map((name,i)=><button key={name} type="button" aria-pressed={value===i} onClick={()=>set(i)}>{name}</button>)}
  </div>
}

function Advance({step,last,set,verb}:{step:number;last:number;set:(n:number)=>void;verb:string}) {
  return <div className="concept-actions">
    <button disabled={step===0} onClick={()=>set(step-1)}>Back</button>
    <button onClick={()=>set(step===last?0:step+1)}>{step===last?<><RotateCcw size={14}/> Start over</>:<>{verb}<ArrowRight size={14}/></>}</button>
    <small>{step+1} / {last+1}</small>
  </div>
}

function Increment(){
  const [s,set]=useState(0)
  return <Lab title="Which value reaches println?" result={['x starts at 5.','Postfix returns 5, then stores 6.','Prefix stores 7 before returning it.','The last read leaves x unchanged.'][s]}>
    {cells([['int x = 5','x++','++x','x'][s],[5,6,7,7][s],['—','5','5 7','5 7 7'][s]],s?2:1,['Expression','Stored x','Console'])}
    <Advance step={s} set={set} last={3} verb="Run line"/>
  </Lab>
}

function CallStack(){
  const [s,set]=useState(0)
  const frames=['main','methodA','methodB','methodC']
  const live=4-Math.abs(3-s)
  return <Lab title="Follow the current invocation" result={s<4?frames[live-1]+' is running. '+(live-1)+' suspended calls.':frames[live]+' returned. Resume '+frames[live-1]+'.'}>
    {stack(frames,live,'running')}
    <Advance step={s} set={set} last={6} verb={s<3?'Call '+frames[live]:'Return to '+frames[live-2]}/>
  </Lab>
}

function Bins(){
  const [i,set]=useState(1)
  return <Lab title="Inspect a table slot" result={['Empty slot. No entry to compare.','Two keys share an index. Follow next to compare the second key.','A crowded bucket can use a tree. The index still points to one bin.'][i]}>
    <Choices label="Bucket index" options={['[0]','[1]','[2]']} value={i} set={set}/>
    {i===0?wires(['table[0]'],['null'],[-1]):i===1?line(['table[1]'],[0],['k₁ → v₁','k₂ → v₂','null']):wires(['left key','right key'],['tree root · bin 2'],[0,0])}
  </Lab>
}

function Lookup(){
  const keys=[5,21,37,53]
  const [i,pick]=useState(2)
  const [s,set]=useState(0)
  const done=s===i
  return <Lab title="Trace a collision in bucket 5" result={s===3?'End of chain. No mapping for 53.':done?'Key matches. Return '+ 'ABC'[s]+'.':keys[i]+' ≠ '+keys[s]+'. Follow next.'}>
    <Choices label="Search key" options={keys.map(k=>'get('+k+')')} value={i} set={n=>{pick(n);set(0)}}/>
    {cells(['5 · A','21 · B','37 · C','null'],s,['Head','Next','Next','End'])}
    {i>0&&<Advance step={s} last={i} set={set} verb="Follow next"/>}
  </Lab>
}

function Resize(){
  const [split,set]=useState(0)
  return <Lab title="Watch one bucket split" result={split?'21 and 53 have a 1 in the 16s place. They move to 5 + 16. The other two keys stay.':'All four keys end in 0101. The mask 15 uses only these four bits.'}>
    <Choices label="Table capacity" options={['Capacity 16','Capacity 32']} value={split} set={set}/>
    <div className="split-bin">
      <span>[5]</span><span>{split?'[21]':'—'}</span>
      {[5,21,37,53].map((k,i)=><b key={k} style={{left:(20+(split?Math.floor(i/2):i)*20)+'%',transform:'translateY('+(split&&(k&16)?100:0)+'%)'}}>
        {k}<small><em>{(k&16)?1:0}</em>{k.toString(2).padStart(4,'0').slice(-4)}</small>
      </b>)}
    </div>
  </Lab>
}

// Nine keys congruent to 5 at capacity 64. Illustrate a possible balanced shape.
const points=[[14,123],[45,85],[76,123],[108,47],[140,123],[173,85],[204,123],[238,85],[268,123]]
const parents=[1,3,1,-1,5,3,7,5,7]
function TreeBin(){
  const [large,size]=useState(1)
  const [inserted,insert]=useState(false)
  const tree=large&&inserted
  const count=inserted?9:8
  const coords=points.slice(0,count).map(([x,y],i)=>tree?[x,y]:[17+31*i,77])
  return <Lab title="Insert a ninth colliding key" result={!inserted?'Eight entries share index 5. Each key is 64 more than the last.':tree?'At capacity 64, put can convert this chain to a tree. One possible search order is shown.':'At capacity 32, put first grows the table to 64. These keys still land in bucket 5.'}>
    <Choices options={['Start at 32','Start at 64']} label="Initial capacity" set={n=>{size(n);insert(false)}} value={large}/>
    <svg viewBox="0 0 286 145" className="concept-tree" role="img" aria-label={count+' entries in a '+(tree?'tree':'chain')}>
      {coords.map(([x,y],i)=>{
        const p=tree?parents[i]:i-1
        return p<0?null:<line key={i} x1={x} y1={y} x2={coords[p][0]} y2={coords[p][1]}/>
      })}
      {coords.map(([x,y],i)=><g key={i} style={{transform:'translate('+x+'px,'+y+'px)'}}><circle r="13"/><text y="3" textAnchor="middle">{5+i*64}</text></g>)}
    </svg>
    <button onClick={()=>insert(!inserted)}>{inserted?'Restore eight keys':'Insert 517'}</button>
  </Lab>
}

function Range(){
  const [end,set]=useState(5)
  const [closed,choose]=useState(0)
  const included=end-1+closed
  return <Lab title="Does the endpoint belong?" result={'IntStream.range'+(closed?'Closed':'')+'(1, '+end+') emits '+included+' value'+(included===1?'':'s')+'.'}>
    <Choices label="Endpoint rule" options={['range','rangeClosed']} value={closed} set={choose}/>
    <label>End {end}<input type="range" min={1} max={7} value={end} onChange={e=>set(+e.target.value)}/></label>
    {cells([1,2,3,4,5,6,7],Array.from({length:included},(_,i)=>i))}
  </Lab>
}

function Future(){
  const [n,input]=useState(10)
  const [s,set]=useState(0)
  const [error,fail]=useState(0)
  return <Lab title="Compose two dependent futures" result={error?'Both dependent futures complete exceptionally. Neither function runs.':['The first future completed with '+n+'.','The second stage receives '+n+' and returns '+n*2+'.','The last stage adds 5 to '+n*2+' and returns '+(n*2+5)+'.'][s]}>
    <Choices label="Source completion" options={['Success','Failure']} set={i=>{fail(i);set(0)}} value={error}/>
    <label>Input {n}<input type="range" min={-10} max={20} value={n} disabled={!!error} onChange={e=>{input(+e.target.value);set(0)}}/></label>
    {cells(error?['failed','skipped','skipped']:[n,s?n*2:'pending',s===2?n*2+5:'pending'],s,['Source','thenApply × 2','thenApply + 5'])}
    {!error&&<Advance step={s} set={set} last={2} verb="Complete stage"/>}
  </Lab>
}

const request=[
  ['Browser','GET /students?id=101'],['AccessFilter','Check session and role'],
  ['Controller','Parse id → 101'],['Service','Apply visibility rules'],
  ['JdbcStore','Bind id = 101'],['Database','Return student row'],
  ['Controller','Attach student to the model'],['JSP','Render escaped fields'],['Browser','200 · HTML']
]
function Mvc(){
  const [s,set]=useState(0)
  const [scenario,choose]=useState(0)
  const trip=scenario===0?request:scenario===1?
    [['Browser','GET /admin'],['AccessFilter','Role denied'],['Browser','403 · Forbidden']]:
    [['Browser','GET /students?id=x'],request[1],['Controller','Reject nonnumeric id'],['Browser','400 · Bad request']]
  return <Lab title="Route a student request" result={trip[s].join(' · ')+(scenario&&s===trip.length-1?' · No SQL runs.':'')}>
    <Choices label="Request" options={['Valid ID','Wrong role','Bad ID']} value={scenario} set={i=>{choose(i);set(0)}}/>
    <div className="mvc-lanes">
      {['Browser','AccessFilter','Controller','Service','JdbcStore','Database','JSP'].map(actor=>
        <div key={actor} data-lit={actor===trip[s][0]}>{actor}<small>{trip.slice(0,s+1).filter(([a])=>a===actor).at(-1)?.[1]}</small></div>)}
    </div>
    <Advance step={s} set={set} last={trip.length-1} verb={s>=5?'Return result':'Forward request'}/>
  </Lab>
}

function Mapping(){
  const [s,set]=useState(0)
  const [missing,choose]=useState(0)
  const id=missing?404:101
  const detail=['find(Student.class, '+id+')','Student → students · id → student_id','SELECT name FROM students WHERE student_id = ?','Bind parameter 1 = '+id,missing?'No row':'101 · Priya',missing?'Return null':'Student(101, "Priya")']
  return <Lab title="From a Java identity to a row and back" result={detail[s]}>
    <Choices label="Find by ID" value={missing} options={['Existing · 101','Missing · 404']} set={i=>{choose(i);set(0)}}/>
    {wires([['Service','Hibernate','Hibernate','JDBC driver','MySQL','Hibernate'][s]],[[ 'Hibernate','Mapping metadata','JDBC statement','MySQL','Result set','Service'][s]],[0])}
    <Advance step={s} set={set} last={5} verb={['Resolve mapping','Prepare SQL','Bind ID','Execute query','Return to caller'][s]}/>
  </Lab>
}

function Transaction(){
  const [s,set]=useState(0)
  const ending=s>=4
  return <Lab title="Compare an entity with the committed row" result={['Load Student 101 in a new transaction.','Only the Java object has changed.','Dirty checking finds a difference from the snapshot.','UPDATE has run. A separate read-committed query still sees the old name in this snapshot model.','Commit succeeded. A new query can see the change.','Rollback undid the update. The Java field did not rewind. Discard this session.'][s]}>
    {cells([s?'Neha':'Priya',ending?'closed':s===3?'Neha':'Priya',s===4?'Neha':'Priya'],[0,0,0,1,2,2][s],['Java object','Inside transaction','Committed row'])}
    <div className="concept-actions">
      {s<3?<button onClick={()=>set(s+1)}>{['Edit name','Check for changes','Flush UPDATE'][s]}</button>:
        !ending&&<><button onClick={()=>set(4)}>Commit change</button><button onClick={()=>set(5)}>Roll back change</button></>}
      <button disabled={!s} onClick={()=>set(0)}>Reload example</button>
    </div>
  </Lab>
}

function Enrollment(){
  const [grade,pick]=useState(0)
  const [linked,link]=useState(true)
  return <Lab title="Edit the enrollment, keep both endpoints" result={linked?'Enrollment 501 owns the date and grade. Student 101 and Course 7 are independent records.':'Only the link row was removed. The student and course remain.'}>
    <div className="enrollment-link" data-connected={linked}>
      <b>Student 101</b><span>{linked?'Enrollment 501':'removed'}</span><b>Course 7</b>
    </div>
    {linked&&<>
      {cells(['2026-09-01',['pending','A','B'][grade]],1,['enrolledOn','grade'])}
      <Choices label="Set grade" options={['Pending','Grade A','Grade B']} value={grade} set={pick}/>
    </>}
    <button onClick={()=>link(!linked)}>{linked?'Remove enrollment':'Restore enrollment'}</button>
  </Lab>
}

const concepts={increment:Increment,stack:CallStack,bins:Bins,lookup:Lookup,resize:Resize,tree:TreeBin,range:Range,future:Future,mvc:Mvc,mapping:Mapping,transaction:Transaction,enrollment:Enrollment}
export function ConceptLab({id}:{id:keyof typeof concepts}){
  const Component=concepts[id]
  return <Component/>
}
