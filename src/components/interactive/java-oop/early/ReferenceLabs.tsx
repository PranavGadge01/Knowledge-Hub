import { useState } from 'react'
import { SimulationShell } from '../../java-fundamentals/SimulationShell'
import { Choices } from '../late/Controls'
import { ObjectGraph } from '../late/Graph'
import { CodeSample } from './controls'
import { changeCopiedMarks, createCopyState, createIdentityState, marksThrough, renameThroughB } from './model'

const identityChoices = [['same', 'Same object'], ['different', 'Different objects']] as const
const copyChoices = [['shallow', 'Shallow copy'], ['deep', 'Deep copy'], ['alias', 'Reference assignment']] as const

export function ObjectIdentity() {
  const [state, setState] = useState(() => createIdentityState('same'))
  const aliased = state.a === state.b
  const source = [
    'Student a = new Student();',
    'a.name = "Amit";',
    aliased ? 'Student b = a;' : 'Student b = new Student();\nb.name = "Amit";',
    state.mutated && 'b.name = "Neha";',
  ].filter(Boolean).join('\n')
  const a = state.objects.find(object => object.id === state.a)!
  const b = state.objects.find(object => object.id === state.b)!
  return <SimulationShell title="Object identity and aliasing" instruction="Choose how b is assigned, then change its object’s name.">
    <Choices label="Reference assignment" value={state.mode} options={identityChoices}
      onChange={mode => { if (mode !== state.mode) setState(createIdentityState(mode)) }} />
    <CodeSample label="Java reference assignments">{source}</CodeSample>
    <ObjectGraph description={aliased ? 'Both references point to Student A.' : 'The references point to two independent Student instances.'}
      rows={[
        [{ id: 'a', title: 'a', kind: 'reference' }, { id: 'b', title: 'b', kind: 'reference' }],
        state.objects.map((student, index) => ({
          id: student.id, title: index === 0 ? 'Student A' : 'Student B', kind: 'object',
          details: [`name = ${JSON.stringify(student.name)}`],
        })),
      ]}
      edges={[{ from: 'a', to: state.a }, { from: 'b', to: state.b }]} />
    <div className="sim-stage" role="status">
      <strong>a == b is {String(aliased)}</strong>
      <code>a.name = {JSON.stringify(a.name)} · b.name = {JSON.stringify(b.name)}</code>
      <p>{aliased ? 'Both references point to the same object. Mutation through b is visible through a.' : 'Each reference points to its own object. Mutation through b only changes Student B.'}</p>
    </div>
    <div className="sim-controls">
      <button type="button" className="button primary" disabled={state.mutated}
        onClick={() => setState(renameThroughB)}>Execute b.name = "Neha"</button>
      <button type="button" className="button" onClick={() => setState(createIdentityState(state.mode))}>Reset</button>
    </div>
  </SimulationShell>
}

export function ObjectCopying() {
  const [state, setState] = useState(() => createCopyState('shallow'))
  const statement = {
    alias: 'Student b = a;',
    shallow: 'this.marks = other.marks;',
    deep: 'this.marks = other.marks.clone();',
  }[state.mode]
  const description = {
    alias: 'a and b point to one Student and reach the same marks array.',
    shallow: 'The two Student instances share the same marks array.',
    deep: 'Each Student instance refers to its own marks array.',
  }[state.mode]
  const source = [
    'Student a = new Student("Amit", new int[]{80, 90});',
    state.mode === 'alias' ? statement : `Student b = new Student(a);\n// In Student(Student other):\n${statement}`,
    state.mutated && 'b.marks[0] = 100;',
  ].filter(Boolean).join('\n')
  return <SimulationShell title="Shallow vs deep copy visualizer" instruction="Choose a copy mode, then update the first mark through b.">
    <Choices label="Copy mode" value={state.mode} options={copyChoices}
      onChange={mode => { if (mode !== state.mode) setState(createCopyState(mode)) }} />
    <ObjectGraph description={description} rows={[
      [{ id: 'a', title: 'a', kind: 'reference' }, { id: 'b', title: 'b', kind: 'reference' }],
      state.students.map((student, index) => ({
        id: student.id, title: index === 0 ? 'Student A' : 'Student B',
        details: ['marks reference'], kind: 'object',
      })),
      state.arrays.map((array, index) => ({
        id: array.id, title: index === 0 ? 'Marks array A' : 'Marks array B',
        details: [`[${array.marks.join(', ')}]`], kind: 'object',
      })),
    ]} edges={[
      { from: 'a', to: state.a },
      { from: 'b', to: state.b },
      ...state.students.map(student => ({ from: student.id, to: student.marksReference })),
    ]} />
    <CodeSample label="Java copy operation">{source}</CodeSample>
    <div className="sim-stage" role="status">
      <strong>Original object's marks[0] is {marksThrough(state, 'a')[0]}</strong>
      <code>b.marks[0] = {marksThrough(state, 'b')[0]}</code>
      <p>{description}</p>
    </div>
    <div className="sim-controls">
      <button type="button" className="button primary" disabled={state.mutated}
        onClick={() => setState(changeCopiedMarks)}>Execute b.marks[0] = 100</button>
      <button type="button" className="button" onClick={() => setState(createCopyState(state.mode))}>Reset</button>
    </div>
  </SimulationShell>
}
