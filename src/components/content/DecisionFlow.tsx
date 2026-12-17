import { ArrowDown, CornerUpLeft } from 'lucide-react'

export function DecisionFlow({ start, condition, whenTrue, whenFalse, end, repeat, caption }: {
  start: string; condition: string; whenTrue: string[]; whenFalse: string[]; end?: string; repeat?: string; caption: string
}) {
  return <figure className="diagram decision-flow">
    <div className="decision-node">{start}</div>
    <ArrowDown size={16} aria-hidden="true" />
    <div className="decision-node question">{condition}</div>
    <div className="decision-branches">
      <div>
        <strong>True</strong>
        {whenTrue.map(step => <div className="decision-node" key={step}>{step}</div>)}
        {repeat && <span className="decision-repeat"><CornerUpLeft size={15} aria-hidden="true" />{repeat}</span>}
      </div>
      <div>
        <strong>False</strong>
        {whenFalse.map(step => <div className="decision-node" key={step}>{step}</div>)}
      </div>
    </div>
    {end && <><ArrowDown size={16} aria-hidden="true" /><div className="decision-node">{end}</div></>}
    <figcaption>{caption}</figcaption>
  </figure>
}
