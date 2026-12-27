import { useState } from 'react'
import { Action, Metrics, ResetButton, SimulationShell } from './controls'

const capacity=8
const slot=(position:number)=>((position%capacity)+capacity)%capacity

export function CircularQueue() {
  // Keep logical positions unwrapped. Pointer rotation then follows the
  // direction of the operation even when the physical index crosses zero.
  const [head,moveHead]=useState(0)
  const [items,replace]=useState<number[]>([])
  const [next,advance]=useState(1)
  const [message,describe]=useState('Both pointers start at slot 0.')
  const size=items.length
  const full=size===capacity-1
  const tail=head+size
  const buffer=Array<number|null>(capacity).fill(null)
  items.forEach((item,i)=>{buffer[slot(head+i)]=item})

  function offer(first:boolean){
    if(full)return
    const position=first?head-1:tail
    if(first)moveHead(head-1)
    replace(first?[next,...items]:[...items,next])
    advance(next+1)
    describe((first?'offerFirst':'offerLast')+' placed '+next+' in slot '+slot(position)+'.')
  }
  function poll(first:boolean){
    if(!size)return
    if(first)moveHead(head+1)
    const position=first?head:tail-1
    replace(first?items.slice(1):items.slice(0,-1))
    describe((first?'pollFirst':'pollLast')+' removed '+buffer[slot(position)]+' from slot '+slot(position)+'.')
  }
  function reset(){
    moveHead(0)
    replace([])
    advance(1)
    describe('Both pointers start at slot 0.')
  }
  return <SimulationShell title="Circular queue" instruction="Try both ends of the deque. One of eight physical slots stays free so head and tail coincide only when empty.">
    <div className="queue-model">
      <svg viewBox="0 0 240 214" role="img" aria-label={`Queue of ${size}. Head ${slot(head)}. Tail ${slot(tail)}.`}>
        <circle cx="120" cy="107" r="76" fill="none" stroke="var(--line)" strokeWidth="7"/>
        {buffer.map((value,i)=>{
          const angle=i*2*Math.PI/capacity
          return <g key={i} transform={`translate(${120+76*Math.sin(angle)} ${107-76*Math.cos(angle)})`}>
            <circle r="21" fill={value===null?'var(--rail)':'var(--accent-soft)'} stroke={i===slot(head)?'var(--accent)':'var(--line)'} strokeWidth="2"/>
            <text textAnchor="middle" y="-5" fontSize="10" fill="var(--muted)">[{i}]</text>
            <text textAnchor="middle" y="12" fontSize="15" fontWeight="650" fill="var(--ink)" key={value}>{value??'·'}</text>
          </g>
        })}
        <g className="queue-pointer" style={{transform:'rotate('+head*360/capacity+'deg)'}}>
          <path d="M113 69 L120 56 L127 69Z" fill="var(--accent)"/>
        </g>
        <g className="queue-pointer" style={{transform:'rotate('+tail*360/capacity+'deg)'}}>
          <circle cx="120" cy={size?62:76} r="5" fill="var(--success)"/>
        </g>
        <text x="120" y="112" textAnchor="middle" fill="var(--ink)" fontSize="14">{size} / {capacity-1}</text>
      </svg>
      <div>
        <strong>{!size?'Empty deque':full?'One slot reserved':slot(tail)<slot(head)?'Tail wrapped around':'Logical order'}</strong>
        <p><b className="head-key">▲</b> Head {slot(head)}{size?' holds '+items[0]+'.':' is empty.'}</p>
        <p><b className="tail-key">●</b> Tail = ({slot(head)} + {size}) % 8 = {slot(tail)}.</p>
        <p>{full?'Remove an element before inserting another.':`The next insertion adds ${next}.`}</p>
      </div>
    </div>
    <div className="sim-controls">
      <Action onClick={()=>offer(true)} disabled={full}>offerFirst()</Action>
      <Action onClick={()=>offer(false)} disabled={full}>offerLast()</Action>
      <Action onClick={()=>poll(true)} disabled={!size}>pollFirst()</Action>
      <Action onClick={()=>poll(false)} disabled={!size}>pollLast()</Action>
      <ResetButton onClick={reset}/>
    </div>
    <p role="status">{message}</p>
    <Metrics rows={[[ 'First → last',items.join(' → ')||'empty'],['Physical slots',capacity],['Size',size],['Head',slot(head)],['Tail',slot(tail)],['State',full?'Full':!size?'Empty':'Available']]}/>
  </SimulationShell>
}

export function SetOperations() {
  const [choice,choose]=useState(1)
  const operations=[
    ['A ∪ B','addAll(b)','Keep each distinct number that occurs in either set.',[true,true,true]],
    ['A ∩ B','retainAll(b)','Keep only the numbers present in both sets.',[false,true,false]],
    ['A − B','removeAll(b)','Start from A and remove every member of B.',[true,false,false]],
    ['B − A','removeAll(a)','Reverse the receiver. Only the numbers unique to B remain.',[false,false,true]],
    ['A △ B','addAll(b); result.removeAll(intersection)','Remove the shared members from the union.',[true,false,true]]
  ] as const
  const groups=[[1,2],[3,4],[5]]
  const [label,method,reason,visible]=operations[choice]
  const members=(mask:readonly boolean[])=>groups.flatMap((g,i)=>mask[i]?g:[]).join(', ')
  return <SimulationShell title="Set operations" instruction="Compare mathematical union, intersection and difference on two integer sets.">
    <div className="sim-controls" role="group" aria-label="Set operation">
      {operations.map(([name],i)=><button className="button" type="button" key={name} aria-pressed={choice===i} onClick={()=>choose(i)}>{name}</button>)}
    </div>
    <svg viewBox="0 0 330 184" className="set-model" role="img" aria-label={label+' contains '+members(visible)}>
      <g fill="var(--rail)" stroke="var(--line)">
        <path data-kept={visible[0]} d="M165 32 A80 80 0 1 0 165 160 A80 80 0 0 1 165 32"/>
        <path data-kept={visible[2]} d="M165 32 A80 80 0 1 1 165 160 A80 80 0 0 0 165 32"/>
        <path data-kept={visible[1]} d="M165 32 A80 80 0 0 1 165 160 A80 80 0 0 1 165 32"/>
      </g>
      <g textAnchor="middle" fill="var(--ink)" fontSize="16">
        <text x="88" y="66">A</text><text x="242" y="66">B</text>
        {groups.map((g,i)=><text key={i} x={88+i*77} y="105" fill={visible[i]?'var(--accent-strong)':'var(--muted)'} fontWeight={visible[i]?700:400}>{g.join(', ')}</text>)}
      </g>
    </svg>
    <div role="status" className="inspect-result"><span key={label}><code>var result = new HashSet&lt;&gt;({choice===3?'b':'a'}); result.{method};</code><br/>{reason} The set now contains {members(visible)}.</span></div>
    <Metrics rows={operations.map(([name,,,mask])=>[name,members(mask)])}/>
  </SimulationShell>
}

// Focus a subtree so arbitrarily large backing arrays remain readable.
export function HeapTree({values}:{values:number[]}) {
  const [index,focus]=useState(0)
  if(!values.length)return <p role="status">Empty heap. Offer an element to create the root.</p>
  const at=index<values.length?index:0
  const indices=[at,2*at+1,2*at+2,4*at+3,4*at+4,4*at+5,4*at+6]
  const positions=[[160,24],[80,85],[240,85],[40,146],[120,146],[200,146],[280,146]]
  return <div className="heap-tree">
    <svg viewBox="0 0 320 174" role="img" aria-label={'Subtree at index '+at+', in level order: '+indices.filter(i=>i<values.length).map(i=>values[i]).join(', ')}>
      {indices.map((i,n)=>{
        if(!n||i>=values.length)return null
        const [x,y]=positions[Math.floor((n-1)/2)]
        return <line key={i} x1={x} y1={y} x2={positions[n][0]} y2={positions[n][1]} stroke="var(--strong-line)" strokeWidth="2"/>
      })}
      {indices.map((i,n)=>i<values.length&&<g key={i} transform={'translate('+positions[n].join(' ')+')'}>
        <circle r="22" fill={n?'var(--rail)':'var(--accent-soft)'} stroke={n?'var(--strong-line)':'var(--accent)'}/>
        <text key={values[i]} textAnchor="middle" fill="var(--ink)" fontSize="16" fontWeight="650">{values[i]}</text>
        <text y="13" textAnchor="middle" fontSize="10" fill="var(--muted)">[{i}]</text>
      </g>)}
    </svg>
    <div>
      <strong>{at?'Subtree at index '+at:'Minimum at the root'}</strong>
      <p>{indices[1]<values.length?'Parent '+values[at]+' is no greater than '+indices.slice(1,3).filter(i=>i<values.length).map(i=>values[i]).join(' or ')+'. Siblings need no ordering.':'This leaf has no children.'}</p>
      <label>Inspect index
        <select value={at} onChange={e=>focus(Number(e.target.value))}>
          {values.map((v,i)=><option key={i} value={i}>[{i}] = {v}</option>)}
        </select>
      </label>
    </div>
  </div>
}

const sorted=[10,20,30,40,50,60,70,80,90]
export function BinarySearch(){
  const [key,setKey]=useState(70)
  const [step,seek]=useState(0)
  let lo=0,hi=sorted.length-1
  const trace=[]
  while(lo<=hi){
    const mid=Math.floor((lo+hi)/2), value=sorted[mid]
    trace.push({lo,hi,mid,value})
    if(value===key) break
    if(value<key) lo=mid+1
    else hi=mid-1
  }
  const done=step===trace.length
  const current=trace[Math.min(step,trace.length-1)]
  const found=done&&current.value===key
  return <SimulationShell title="Binary search visualizer" instruction="The middle value rules out one side of the sorted array. Change the key to try a missing value.">
    <label>Search key · {key}<input type="range" value={key} min={0} max={100} onChange={e=>{setKey(+e.target.value);seek(0)}}/></label>
    <div className="search-interval">{sorted.map((v,i)=>
      <div key={v} data-out={done?(!found||current.mid!==i):i<current.lo||i>current.hi} data-mid={i===current.mid&&(!done||found)}>
        <small>[{i}]</small><b>{v}</b>
      </div>)}</div>
    <p role="status">{done?(found?'Found '+key+' at index '+current.mid+'.':'No match. The insertion point is '+lo+'.'):
      'Compare '+key+' with '+current.value+' at index '+current.mid+'. '+(key===current.value?'Equal. The search can stop.':key<current.value?'Keep only the smaller values to the left.':'Keep only the larger values to the right.')}</p>
    <div className="sim-controls">
      <Action onClick={()=>seek(step+1)} disabled={done}>Compare midpoint</Action>
      <Action onClick={()=>seek(step-1)} disabled={!step}>Back</Action>
      <ResetButton onClick={()=>{setKey(70);seek(0)}}/>
    </div>
    <Metrics rows={[[ 'Low',done?lo:current.lo],['High',done?hi:current.hi],['Comparisons',step],['Result',done?(found?current.mid:'Not found'):'Pending']]}/>
  </SimulationShell>
}
