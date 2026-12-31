// The text trace beside each visual carries the same state for screen readers.
// Keep identities stable as a reference changes target or a buffer is edited.
type Targets = [string, string?]
type Refs = [string, 0 | 1][]

function References({ objects, refs }: { objects: Targets, refs: Refs }) {
  return <svg className="grade-refs" viewBox="0 0 320 112" aria-hidden>
    {objects.map((label,i) => label && <g key={i} transform={`translate(181 ${10+i*54})`}>
      <rect width="137" height="38" rx="8" />
      <text x="68" y="24" textAnchor="middle" key={label}>{label}</text>
    </g>)}
    {refs.map(([variable,target],i)=>{
      const y = 56+(i-(refs.length-1)/2)*33
      const end = 29+54*target+(i-(refs.length-1)/2)*8
      return <g key={variable}>
        <text x="6" y={y+4}>{variable}</text>
        <path d={`M 70 ${y} C 122 ${y}, 122 ${end}, 176 ${end} m -6 -4 l 6 4 -6 4`}/>
      </g>
    })}
  </svg>
}

export function GradeDiagram({topic, option, step}: {topic:number, option:number, step:number}){
  const edited = option === 1
  const moved = step > 0
  switch (topic) {
    case 2:
      return <References refs={[['input',0],['name',edited?0:1]]}
        objects={[moved?'char[] Smit':'char[] Amit',edited?undefined:'String Amit']}/>
    case 3:
      return <References refs={[[ 'name',edited && moved ? 1:0 ],['old',0]]}
        objects={['A · Amit',!moved ? undefined : edited ? 'B · AMIT' : 'AMIT · unused']}/>
    case 4: {
      const refs: Refs = [['code',0]]
      if(moved) refs.push(['typed',1])
      if(step===2) refs.push(['saved',edited?0:1])
      return <References refs={refs} objects={['Pool · CS',moved?'New · CS':undefined]}/>
    }
    case 8:
      return <References refs={[['report',0],['saved',edited?1:0]]}
        objects={[moved?'Builder AB':'Builder A',edited?'String A':undefined]}/>
    case 16:
      return <References refs={moved?[['a',0],['b',edited?1:0]]:[['a',0]]}
        objects={['Integer 127',edited && moved?'Integer 128':undefined]}/>
    case 19:
      return edited ? null : <References refs={step?[['box',0],['store',0]]:[['box',0]]}
        objects={[step===2?'Box · 85':'Box · null']}/>
    case 26:
      return <References refs={[['scores',0],['raw',0]]} objects={[step?'List · ["85"]':'List · []']}/>
    case 10:
      return <div className="grade-slots" aria-hidden>
        <span>0041<small>0</small></span><span>D83D<small>1</small></span><span>DE00<small>2</small></span>
        {moved && <><b>A</b>{edited?<b style={{gridColumn:'span 2'}}>😀</b>:<><b>high</b><b>low</b></>}</>}
      </div>
    case 11:
      return <div className="grade-match" aria-hidden>
        <span data-match={moved && !edited}>ID: </span><span data-match={moved}>A17</span>
      </div>
    case 15:
      return <div className="grade-slots" aria-hidden>
        {[1,85,1].map((mark,i)=><span key={i} data-removed={moved && i===(edited?0:1)}>
          {moved && i===(edited?0:1) ? <><s>{mark}</s><small>removed</small></> : <>{mark}<small>slot {i}</small></>}
        </span>)}
      </div>
    case 24:
      return <div className="grade-slots" aria-hidden>
        <span>Integer<small>source</small></span><span>{step===2 && edited?'✕':'T'}<small>transfer</small></span>
        <span>{moved?edited?'Double':'Number':'?'}<small>archive</small></span>
        <b>85</b>{step===2 && !edited && <b style={{gridColumn:3}}>85</b>}
      </div>
    default:
      return null
  }
}
