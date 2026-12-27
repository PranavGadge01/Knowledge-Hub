import type { Probe } from '../../../content/experiments/uml-scenarios'
import { useId, useState } from 'react'
import './late-simulations.css'

export type GraphNode = {
  id: string
  title: string
  details?: readonly string[]
  kind?: 'reference' | 'object' | 'type' | 'inactive' | 'error'
}

export type GraphEdge = {
  from: string
  to: string
  style?: 'reference' | 'aggregation' | 'composition' | 'realization' | 'generalization' | 'association' | 'dependency' | 'invalid'
  inactive?: boolean
  markDepth?: number
  label?: string
}

const relation = {
  reference: 'points to', aggregation: 'groups', composition: 'contains', realization: 'implements',
  generalization: 'extends', association: 'is associated with', dependency: 'depends on', invalid: 'cannot link to',
}

const meaning = {
  reference: 'The variable holds a reference to this target. Assigning the variable elsewhere leaves the target itself unchanged.',
  aggregation: 'The group can lose this member without destroying the member. The hollow diamond marks the group.',
  composition: 'The filled diamond marks the owner. In this model the part belongs to that one whole.',
  realization: 'The class supplies the interface contract. A call through that interface can reach this implementation.',
  generalization: 'The triangle points to the more general type. A subtype can be used through this supertype.',
  association: 'One object knows about another. This link alone makes no promise about ownership.',
  dependency: 'The source uses the target for some operation. It need not keep it in a field.',
  invalid: 'This connection violates the type rules. It cannot be used as a valid inheritance or reference path.',
}

export function ObjectGraph({ description, rows, edges, columnGap = 16, caption,probes,markKey }: {
  markKey?:string
  probes?:Probe[]
  description: string
  rows: readonly (readonly (GraphNode | null)[])[]
  edges: readonly GraphEdge[]
  columnGap?: number
  caption?: string
}) {
  const id = useId()
  const [selected, select] = useState('')
  const edgeKey = (e: GraphEdge) => [e.from,e.to,e.style,e.label].join('/')
  const active = edges.find(e=>edgeKey(e)===selected)
  const [probe,tryProbe]=useState(-1)
  const scenario=probes?.[probe]
  const route=scenario?.[1]
  const width = 350
  const padding = 8
  const rowGap = 30
  let y = padding
  const nodes = rows.flatMap(row => {
    const rowHeight = 38 + Math.max(0, ...row.map(node => node?.details?.length ?? 0)) * 15
    const columnWidth = (width - padding * 2 - columnGap * (row.length - 1)) / row.length
    const nodeWidth = Math.min(columnWidth, row.length === 1 ? 205 : 166)
    const positioned = row.flatMap((node, index) => node ? [{
      ...node, x: padding + index * (columnWidth + columnGap) + (columnWidth - nodeWidth) / 2,
      y, width: nodeWidth, height: rowHeight,
    }] : [])
    y += rowHeight + rowGap
    return positioned
  })
  const height = y - rowGap + padding
  const position = new Map(nodes.map(node => [node.id, node]))

  return <figure className="java-oop-graph">
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={description}>
      <defs>
        <marker id={`${id}-arrow`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1 7 4 1 7" className="java-oop-line" />
        </marker>
        <marker id={`${id}-triangle`} markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1 11 6 1 11 Z" className="java-oop-marker" />
        </marker>
        <marker id={`${id}-diamond`} markerWidth="16" markerHeight="12" refX="1" refY="6" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 6 8 1 15 6 8 11 Z" className="java-oop-marker" />
        </marker>
        <marker id={`${id}-filled-diamond`} markerWidth="16" markerHeight="12" refX="1" refY="6" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 6 8 1 15 6 8 11 Z" className="java-oop-marker filled" />
        </marker>
      </defs>
      {edges.map(({ from, to, style = 'reference', inactive, label, markDepth }) => {
        const start = position.get(from)
        const end = position.get(to)
        if (!start || !end) return null
        const down = start.y < end.y
        const sideways = start.y === end.y
        const right = start.x < end.x
        const x1 = sideways ? start.x + (right ? start.width : 0) : start.x + start.width / 2
        const x2 = sideways ? end.x + (right ? 0 : end.width) : end.x + end.width / 2
        const y1 = sideways ? start.y + start.height / 2 : start.y + (down ? start.height : 0)
        const y2 = sideways ? end.y + end.height / 2 : end.y + (down ? 0 : end.height)
        const diamond = style === 'composition' ? 'filled-diamond' : style === 'aggregation' ? 'diamond' : undefined
        const endMarker = style === 'reference' || style === 'dependency' ? 'arrow' : style === 'realization' || style === 'generalization' ? 'triangle' : undefined
        const middle = diamond ? y1 + (down ? 16 : -16) : (y1 + y2) / 2
        const path = sideways ? `M${x1} ${y1} H${x2}` : `M${x1} ${y1} V${middle} H${x2} V${y2}`
        return <g key={`${from}-${to}-${style}`} opacity={route?route.includes(from)&&route.includes(to)?1:.18:active && (active.from!==from || active.to!==to) ? .2 : 1}>
          <path d={path} data-follow={active?.from===from && active.to===to} className={`java-oop-line ${style} ${inactive ? 'inactive' : ''}`}
            markerStart={diamond ? `url(#${id}-${diamond})` : undefined}
            markerEnd={endMarker ? `url(#${id}-${endMarker})` : undefined} />
          {markDepth!==undefined && <path key={markKey} className="graph-pulse gc-mark" d={path} pathLength={1} style={{animationDelay:markDepth*430+'ms'}}/>}
          {!inactive && active?.from===from && active.to===to && <path className="graph-pulse" d={path} pathLength={1}/>}
          {label && <text className="java-oop-edge-label" x={sideways ? (x1 + x2) / 2 : x2 + 6}
            y={sideways ? y1 - 5 : down ? y2 - 3 : y2 + 11} textAnchor={sideways ? 'middle' : 'start'}>{label}</text>}
        </g>
      })}
      {nodes.map(node => <g key={node.id} data-probe={route?.includes(node.id)} style={{animationDelay:route?Math.max(0,route.indexOf(node.id))*280+'ms':undefined}} data-arrival={active?.to===node.id} opacity={route?route.includes(node.id)?1:.38:active && node.id!==active.from && node.id!==active.to ? .35 : 1} className={`java-oop-node ${node.kind || 'object'}`}>
        <rect x={node.x} y={node.y} width={node.width} height={node.height} rx="7" />
        <text x={node.x + node.width / 2} y={node.y + (node.details?.length ? 23 : 24)} textAnchor="middle">
          <tspan className="java-oop-node-title">{node.title}</tspan>
          {node.details?.map((detail, index) => <tspan key={index} x={node.x + node.width / 2} dy="15">{detail}</tspan>)}
        </text>
      </g>)}
    </svg>
    {edges.length>0 && <details className="graph-paths" onToggle={e=>{if(!e.currentTarget.open) select('')}}>
      <summary>Trace a connection</summary>
      {edges.map(edge=>{
        const key = edgeKey(edge)
        const start = position.get(edge.from)
        const end = position.get(edge.to)
        if (!start || !end) return null
        return <button type="button" key={key} aria-pressed={selected===key} onClick={()=>{tryProbe(-1);select(key===selected?'':key)}}>
          <b>{start.title}</b> {relation[edge.style??'reference']} <b>{end.title}</b>
          {edge.inactive?' (inactive)':''}
        </button>
      })}
    <div aria-live="polite">{active && <div className="inspect-result" key={selected}><strong>{position.get(active.from)?.title} {relation[active.style??'reference']} {position.get(active.to)?.title}</strong>
      {active.label && <span>{active.label}</span>}
      <span>{active.inactive?'This link is inactive. It cannot carry a live reference in the current state.':meaning[active.style??'reference']}</span></div>}</div>
    </details>}
    {probes && <div className="uml-probes">
      <div className="ex-options" role="group" aria-label="Test this relationship">
        {probes.map(([name],i)=><button type="button" key={name} aria-pressed={probe===i} onClick={()=>{select('');tryProbe(probe===i?-1:i)}}>{name}</button>)}
      </div>
      <div aria-live="polite">{scenario&&<div key={probe} className="inspect-result">{scenario[2]}</div>}</div>
    </div>}
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}
