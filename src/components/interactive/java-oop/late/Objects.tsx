import { useState } from 'react'
import { SimulationShell } from '../../java-fundamentals/SimulationShell'
import { Choices, ResetButton, Slider } from './Controls'
import { ObjectGraph, type GraphEdge, type GraphNode } from './Graph'
import {
  aliasStudents, changeOwnership, compareStudents, initialEquality, ownershipGraph, replaceEqualityStudent,
  type OwnershipState,
} from './behavior-model'

const ownershipModes = [['aggregation', 'Aggregation'], ['composition', 'Composition']] as const

export function OwnershipVisualizer() {
  const [state, setState] = useState<OwnershipState>({ mode: 'aggregation', hasWholeReference: true })
  const graph = ownershipGraph(state)
  const aggregation = state.mode === 'aggregation'
  const topVariable = aggregation ? 'department' : 'order'
  const externalRefs = graph.roots.filter(root => root.target !== graph.whole.id)
  const showObject = ({ id, name, reachable }: typeof graph.whole): GraphNode => ({
    id, title: name, details: [reachable ? 'Reachable' : 'Eligible for GC'], kind: reachable ? 'object' : 'inactive',
  })
  const rows: GraphNode[][] = [
    [{ id: 'root', title: state.hasWholeReference ? topVariable : `${topVariable} = null`, details: ['Local reference'], kind: 'reference' }],
    [showObject(graph.whole)],
    graph.parts.map(showObject),
  ]
  if (externalRefs.length > 0) rows.push(externalRefs.map(({ name }) => ({ id: name, title: name, details: ['External reference'], kind: 'reference' })))
  const edges: GraphEdge[] = [
    ...graph.edges.map(({ from, target }): GraphEdge => ({ from, to: target, style: state.mode, inactive: !graph.whole.reachable })),
    ...graph.roots.map(({ name, target }) => ({ from: name === topVariable ? 'root' : name, to: target })),
  ]
  const explanation = state.hasWholeReference
    ? aggregation ? 'Department holds references to independently created Teacher objects. Their external references also reach them.'
      : 'Order creates its private items. In this model, the path to each item passes through Order.'
    : aggregation ? 'The Department is eligible for garbage collection. Both Teacher objects remain reachable through their external references.'
      : 'The Order and both OrderItem objects are eligible for garbage collection. No live path reaches them in this model.'
  return <SimulationShell title="Aggregation and composition ownership visualizer" instruction="Remove the local reference to the whole and follow the remaining live paths.">
    <Choices label="Ownership relationship" options={ownershipModes} value={state.mode} onChange={mode => setState({ mode, hasWholeReference: true })} />
    <ObjectGraph description={explanation} rows={rows} edges={edges} />
    <div className="sim-controls">
      <button type="button" className="button primary" disabled={!state.hasWholeReference} onClick={() => setState(previous => changeOwnership(previous, 'remove'))}>Remove reference to whole</button>
      <ResetButton onClick={() => setState(previous => changeOwnership(previous, 'reset'))} />
    </div>
    <div className="sim-stage" role="status"><p>{explanation}</p></div>
    <p className="sim-caption">The diamond belongs at the whole. Eligibility indicates that a collector may reclaim the object later.</p>
  </SimulationShell>
}

export function ObjectEquality() {
  const [state, setState] = useState(initialEquality)
  const result = compareStudents(state)
  const students = result.sameObject ? [result.a] : [result.a, result.b]
  const comparisons = [
    ['a == b', result.sameObject],
    ['a.equals(b)', result.equal],
    ['a.hashCode() == b.hashCode()', result.sameHash],
  ] as const
  return <SimulationShell title="Object equality experiment" instruction="Compare reference identity, value equality and hash codes for the source's Student class.">
    <label className="inline-check"><input type="checkbox" checked={state.aliased} onChange={event => setState(previous => aliasStudents(previous, event.target.checked))} />
      Make b reference the same object as a
    </label>
    <div className="java-oop-fields">
      <Slider label="Student a roll number" value={result.a.roll} min={1} max={200} onChange={roll => setState(previous => replaceEqualityStudent(previous, 'a', roll))} />
      <Slider label="Student b roll number" value={result.b.roll} min={1} max={200} disabled={state.aliased} onChange={roll => setState(previous => replaceEqualityStudent(previous, 'b', roll))} />
    </div>
    <ObjectGraph description={`a refers to Student ${result.a.id}. b refers to Student ${result.b.id}.`}
      rows={[[{ id: 'a', title: 'Student a', kind: 'reference' }, { id: 'b', title: 'Student b', kind: 'reference' }],
        students.map(student => ({ id: String(student.id), title: `Student #${student.id}`, details: [`final rollNumber = ${student.roll}`] }))]}
      edges={[{ from: 'a', to: String(result.a.id) }, { from: 'b', to: String(result.b.id) }]} />
    <dl className="java-oop-metrics sim-stage" aria-live="polite">
      {comparisons.map(([label, value]) => <div key={label}><dt><code>{label}</code></dt><dd>{String(value)}</dd></div>)}
    </dl>
    <p className="sim-caption">This Student defines equality by roll number and returns that number as its hash code. Editing a roll number creates a replacement Student because the field is final.</p>
    <ResetButton onClick={() => setState(initialEquality())} />
  </SimulationShell>
}
