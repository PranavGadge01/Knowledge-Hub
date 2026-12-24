import { useId } from 'react'

// A thread requests a lock. A lock points back to its owner.
export function LockGraph({ cyclic, first = 'L1', second = 'L2' }: {
  cyclic: boolean; first?: string; second?: string
}) {
  const id = useId()
  const nodes = [
    { x: 60, y: 32, label: 'Thread 1', kind: 'thread' },
    { x: 310, y: 32, label: 'Lock ' + first, kind: 'lock' },
    { x: 310, y: 188, label: 'Thread 2', kind: 'thread' },
    { x: 60, y: 188, label: 'Lock ' + second, kind: 'lock' },
  ]
  const edges = [
    { line:'M116 32H252', x:185, y:23, waits:true },
    { line:'M310 55V163', x:310, y:110, waits:false },
    { line:cyclic?'M254 188H118':'M116 188H252', x:185, y:179, waits:cyclic },
    ...(cyclic?[{ line:'M60 165V57', x:60, y:110, waits:false }]:[]),
  ]
  const description = 'Thread 1 waits for ' + first + ', held by Thread 2. ' +
    (cyclic ? 'Thread 2 waits for ' + second + ', held by Thread 1.' : 'Thread 2 also holds ' + second + ' and can finish.')
  return <svg className="lock-graph" viewBox="0 0 370 220" role="img" aria-label={description}>
    <defs>{['sand','success'].map(color=><marker id={id+color} key={color} markerWidth="5" markerHeight="6" refX="4.6" refY="3" orient="auto">
      <path d="M0 0L5 3 0 6Z" fill={'var(--'+color+')'}/>
    </marker>)}</defs>
    {edges.map(({line,x,y,waits},i)=>{
      const tone = waits?'sand':'success'
      return <g key={i} color={'var(--'+tone+')'}>
        <path d={line} stroke="currentColor" strokeWidth="2.3" strokeDasharray={waits?'5 4':undefined} markerEnd={`url(#${id}${tone})`}/>
        <text x={x} y={y} textAnchor="middle" fill="currentColor" stroke="var(--surface)" strokeWidth="9" paintOrder="stroke"
          fontSize="14" fontWeight="550">{waits?'waits for':'held by'}</text>
      </g>
    })}
    {nodes.map(({x,y,label,kind})=><g key={label} transform={`translate(${x},${y})`}>
      <rect x="-54" y="-21" width="108" height="42" rx={kind==='lock'?8:21}
        fill={kind==='lock'?'var(--rail)':'var(--accent-soft)'} stroke={kind==='lock'?'var(--strong-line)':'var(--accent)'}/>
      <text y="5" textAnchor="middle" fontWeight="600" fontSize="15" fill="var(--ink)">{label}</text>
    </g>)}
    {!cyclic && <text x="60" y="113" textAnchor="middle" fill="var(--success)" fontSize="14">No cycle</text>}
  </svg>
}
