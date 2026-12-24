import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export function Compaction({ rows }: { rows: string[] }) {
  const [stage, change] = useState(0)
  const source = rows[0].split('|').slice(1)
  const moves = source.flatMap((value,from) => {
    const to = source.slice(0,from).filter(v=>v!=='·').length
    return value!=='·' && from!==to ? [{value,from,to}] : []
  })
  const heap = [...source]
  for (const {value,from,to} of moves.slice(0,stage)) {
    heap[to] = value
    heap[from] = '·'
  }
  const move = moves[stage-1]
  const maxFree = Math.max(...heap.join('').split(/[^·]/).map(run=>run.length))
  const finished = stage===moves.length
  return <div className="compaction">
    <div className="memory-slots">
      {[source,heap].map((values,index)=><div key={index}>
        <b>{index===0?'Before':finished?'After compaction':'Working heap'}</b>
        <div>{values.map((cell,col)=><span key={col} data-empty={cell==='·'}
          data-moved={index===1 && move?.to===col} aria-label={'Slot '+(col+1)+', '+(cell==='·'?'free':cell)}>
          {cell}
        </span>)}</div>
      </div>)}
    </div>
    <div className="sim-controls">
      <button type="button" className="button" disabled={!stage} onClick={()=>change(stage-1)}><ArrowLeft size={14}/>Undo move</button>
      <button type="button" className="button primary" onClick={()=>change(finished ? 0 : stage+1)}>
        {finished ? 'Start over' : 'Move '+moves[stage].value}<ArrowRight size={14}/>
      </button>
    </div>
    <div aria-live="polite" className="slot-change">
      {move ? move.value+' moved from slot '+(move.from+1)+' to '+(move.to+1)+'.' : 'A is already in place.'}
      {' '}Largest free block · <b>{maxFree} slots</b>
    </div>
  </div>
}

export function StringSlice({ text }: {text:string}) {
  const [start,setStart] = useState(0)
  const [end,setEnd] = useState(4)
  return <div className="substring">
    <div className="slice-cells" aria-label={text}>{text.split('').map((c,i)=>
      <div key={i} data-included={i>=start && i<end}>
        <small>{i}</small><b>{c===' '?'␣':c}</b>
      </div>)}
    </div>
    <div className="slice-controls">
      <label>Start · {start}<input type="range" min={0} max={text.length} value={start}
        onChange={e=>{const n=+e.target.value; setStart(n); setEnd(Math.max(n,end))}}/></label>
      <label>End · {end}<input type="range" min={0} max={text.length} value={end}
        onChange={e=>{const n=+e.target.value; setEnd(n); setStart(Math.min(n,start))}}/></label>
    </div>
    <div className="slice-result" aria-live="polite">
      <code>s.substring({start}, {end})</code> → <b>"{text.substring(start,end)}"</b>
      <div>{start===end?'Equal bounds give an empty string.':'Start is included. End is excluded.'}</div>
    </div>
  </div>
}
