import { ArrowRight } from 'lucide-react'
import { useId, useState } from 'react'
import { parseInt32 } from '../../models'
import { SimulationShell } from '../../java-fundamentals/SimulationShell'
import { Choices, SimConsole } from '../late/Controls'
import { ObjectGraph } from '../late/Graph'
import { CodeSample } from './controls'
import {
  assignShadowedField, chainStudentConstructors, constructStudent, constructorSignatures, initializationTrace,
  type ConstructorOverload, type InitializationMode,
} from './model'

const overloads = Object.keys(constructorSignatures) as ConstructorOverload[]

export function ConstructorSelection() {
  const nameId = useId()
  const [overload, setOverload] = useState<ConstructorOverload>('full')
  const [roll, setRoll] = useState('101')
  const [name, setName] = useState('Amit')
  const rollNumber = overload === 'none' ? 0 : parseInt32(roll)
  const student = rollNumber === null ? null : constructStudent(overload, rollNumber, name)

  return <SimulationShell title="Constructor experiment" instruction="Choose an argument list and inspect the fields set by the selected constructor.">
    <fieldset className="oop-options">
      <legend>Select a constructor</legend>
      {overloads.map(choice => <label key={choice}>
        <input type="radio" name={nameId} checked={overload === choice} onChange={() => setOverload(choice)} />
        <code>{constructorSignatures[choice]}</code>
      </label>)}
    </fieldset>
    <div className="oop-fields">
      {overload !== 'none' && <label>Roll number
        <input inputMode="numeric" value={roll} maxLength={11} aria-invalid={rollNumber === null} onChange={event => setRoll(event.target.value)} />
      </label>}
      {overload === 'full' && <label>Student name<input value={name} maxLength={40} onChange={event => setName(event.target.value)} /></label>}
    </div>
    {student ? <>
      <CodeSample label="Constructor invocation">{`Student s = ${student.invocation};`}</CodeSample>
      <div className="sim-panel violet" role="status"><strong>Initialized Student object</strong>
        <code>rollNumber = {student.fields.rollNumber}</code>
        <code>name = {JSON.stringify(student.fields.name)}</code>
      </div>
      <CodeSample label="Selected constructor body" highlight>{[
        `${constructorSignatures[overload]} {`, ...student.body.map(line => '    ' + line), '}',
      ].join('\n')}</CodeSample>
    </> : <div className="sim-stage fail" role="status">Enter a whole number in Java’s int range, from −2,147,483,648 to 2,147,483,647.</div>}
  </SimulationShell>
}

const shadowingModes = [['parameter', 'Assign to parameter'], ['field', 'Assign to field with this']] as const
export function ThisShadowing() {
  const [mode, setMode] = useState<'parameter' | 'field'>('parameter')
  const qualify = mode === 'field'
  const values = assignShadowedField(101, qualify)
  return <SimulationShell title="Field and parameter shadowing" instruction="Compare the two constructor assignments for new Student(101).">
    <Choices label="Assignment target" value={mode} options={shadowingModes} onChange={setMode} />
    <CodeSample label="Assignment in the constructor">{qualify ? 'this.rollNumber = rollNumber;' : 'rollNumber = rollNumber;'}</CodeSample>
    <div className={qualify ? 'oop-shadowing field-assignment' : 'oop-shadowing'} role="status">
      <div className="sim-panel"><strong>Constructor parameter</strong><code>rollNumber = {values.parameter}</code><span>Local value</span></div>
      <ArrowRight aria-hidden="true" size={21} />
      <div className="sim-panel violet"><strong>Current Student object</strong><code>this.rollNumber = {values.field}</code>
        <span>{qualify ? 'Receives the parameter value' : 'Retains its default value'}</span></div>
    </div>
    <p className="sim-stage">{qualify ? 'The qualified left-hand side selects the current object’s field.' : 'Both unqualified names resolve to the constructor parameter.'}</p>
  </SimulationShell>
}

const initModes = [['first', 'First object'], ['second', 'Second object']] as const
const initTraces = { first: initializationTrace('first'), second: initializationTrace('second') }
const chainExample = chainStudentConstructors('roll', 101, 'Amit')

export function InitializationOrder() {
  const [mode, setMode] = useState<InitializationMode>('first')
  const [step, setStep] = useState(0)
  const { phases, snapshots } = initTraces[mode]
  const snapshot = snapshots[step]
  const finalStep = phases.length

  return <SimulationShell title="Initialization order visualizer" instruction="Step through InitializationDemo.java to compare construction before and after class initialization.">
    <Choices label="Object creation" value={mode} options={initModes} onChange={value => {
      if (value !== mode) { setMode(value); setStep(0) }
    }} />
    <p>{mode === 'first'
      ? 'Parent and Child start uninitialized. The first new Child() triggers class initialization before allocation.'
      : 'Parent and Child are already initialized successfully. The second instance starts with its own default field values.'}</p>
    <ol className="oop-initialization-steps" aria-label="Initialization sequence">
      {phases.map((phase, index) => <li key={phase.title}
        aria-current={snapshot.active === phase ? 'step' : undefined} data-executed={index < step}>{phase.title}</li>)}
    </ol>
    <div className="sim-controls">
      <button type="button" className="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous step</button>
      <button type="button" className="button primary" disabled={step === finalStep} onClick={() => setStep(step + 1)}>Execute next</button>
      <button type="button" className="button" disabled={step === finalStep} onClick={() => setStep(finalStep)}>Run all</button>
      <button type="button" className="button" onClick={() => setStep(0)}>Reset</button>
    </div>
    <div className="sim-stage" role="status">
      <strong>Step {step} of {finalStep} · {snapshot.active?.title ?? 'Ready'}</strong>
      <span>Parent class {snapshot.classes.parent ? 'initialized' : 'pending'} · Child class {snapshot.classes.child ? 'initialized' : 'pending'}</span>
    </div>
    <CodeSample label={snapshot.active ? 'Active Java lines' : 'Java object creation'} highlight={snapshot.active !== null}>
      {snapshot.active?.code.join('\n') ?? 'new Child();'}
    </CodeSample>
    {snapshot.fields && <ObjectGraph
      description="One Child object holds both superclass-declared and subclass-declared state."
      rows={[
        [{ id: 'this', title: step === finalStep ? 'new Child() result' : 'this', kind: 'reference' }],
        [{ id: 'child', title: 'One Child object', kind: 'object', details: [
          `Parent state · number = ${snapshot.fields.number}`,
          `Child state · value = ${snapshot.fields.value}`,
        ] }],
      ]} edges={[{ from: 'this', to: 'child' }]} />}
    <SimConsole>{snapshot.output.join('\n') || 'No output yet.'}</SimConsole>
    <details className="sim-stage"><summary>Same-class chaining in ChainDemo.java</summary>
      <CodeSample label="Same-class constructor chain">{[
        `Student s = ${chainExample.invocation};`, '// In Student(int rollNumber):', chainExample.delegation,
      ].join('\n')}</CodeSample>
      <SimConsole>{chainExample.output.join('\n')}</SimConsole>
      <p>The two-argument constructor initializes the fields before control returns to the one-argument constructor.</p>
    </details>
  </SimulationShell>
}
