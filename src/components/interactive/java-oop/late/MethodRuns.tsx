import { StepPlayback } from '../../../content/StepPlayback'
import { useState } from 'react'
import { SimulationShell } from '../../java-fundamentals/SimulationShell'
import { Choices, JavaSample, ResetButton, SimConsole } from './Controls'
import { ObjectGraph } from './Graph'
import {
  animalTypes, castAnimal, combinedDispatch, constructorDispatchSteps, dispatchMember,
  type AnimalType, type Member,
} from './behavior-model'

const animalOptions = animalTypes.map(animal => [animal, animal] as const)
const members = [['sound', 'Instance method sound()'], ['identify', 'Static method identify()'], ['name', 'Instance field name']] as const
const combinedOptions = [['Parent', 'Parent reference'], ['Child', 'Child reference']] as const

function CombinedDispatch() {
  const [reference, setReference] = useState<'Parent' | 'Child'>('Parent')
  const result = combinedDispatch(reference)
  return <details className="java-oop-section">
    <summary>Compare overloading with runtime overriding</summary>
    <Choices label="Reference type for the same Child object" options={combinedOptions} value={reference} onChange={setReference} />
    <JavaSample>{result.code}</JavaSample>
    <div className="sim-stage" role="status">
      <p>The compiler selects <code>{result.signature}</code>.</p>
      <p>The call executes <code>{result.implementation}</code>.</p>
    </div>
    <SimConsole>{result.output}</SimConsole>
  </details>
}

export function DynamicDispatch() {
  const [actual, setActual] = useState<AnimalType>('Dog')
  const [member, setMember] = useState<Member>('sound')
  const [executed, setExecuted] = useState(false)
  const result = dispatchMember(actual, member)
  const instanceMethod = member === 'sound'
  return <SimulationShell title="Dynamic method dispatch simulator" instruction="Change the object or member and execute the expression through an Animal reference.">
    <Choices label="Actual object type" options={animalOptions} value={actual} onChange={value => { setActual(value); setExecuted(false) }} />
    <Choices label="Member to access" options={members} value={member} onChange={value => { setMember(value); setExecuted(false) }} />
    <ObjectGraph description={`An Animal reference points to a ${actual}. ${result.phase} selects ${result.selected}.`}
      rows={[[{ id: 'a', title: 'Animal a', details: ['Compile-time type'], kind: 'reference' },
        { id: 'actual', title: `${actual} #1`, details: ['Actual object'] }],
      [{ id: 'selection', title: result.phase, details: [result.selected], kind: 'type' }]]}
      edges={[{ from: 'a', to: 'actual' }, { from: instanceMethod ? 'actual' : 'a', to: 'selection' }]} />
    <JavaSample>{result.code}</JavaSample>
    <button type="button" className="button primary" onClick={() => setExecuted(true)}>Execute member access</button>
    <SimConsole>{executed ? result.output : 'Ready to execute'}</SimConsole>
    <p className="sim-caption">{instanceMethod
      ? 'The Animal type makes sound() available. The actual receiver selects the override.'
      : member === 'identify'
        ? 'Animal identifies the static method at compile time. In normal Java code, call this method as Animal.identify().'
        : 'The expression uses the field declared by Animal. Dog and Cat also declare their own name fields.'}</p>
    <CombinedDispatch />
  </SimulationShell>
}

export function ReferenceCasting() {
  const [actual, setActual] = useState<AnimalType | 'null'>('Dog')
  const [target, setTarget] = useState<AnimalType>('Dog')
  const result = castAnimal(actual, target)
  const references = [
    { id: 'a', title: 'Animal a', details: [actual === 'null' ? 'null' : 'Original reference'], kind: 'reference' as const },
    { id: 'result', title: `${target} result`, details: [result.resultIdentity ? 'Converted reference' : result.succeeds ? 'null' : 'No assignment'], kind: 'reference' as const },
  ]
  return <SimulationShell title="Reference casting checker" instruction="Test a cast and compare it with instanceof for the same value.">
    <label className="java-oop-input">Actual value of Animal reference
      <select value={actual} onChange={event => setActual(event.target.value as AnimalType | 'null')}>
        {animalTypes.map(value => <option key={value} value={value}>{`new ${value}()`}</option>)}
        <option value="null">null</option>
      </select>
    </label>
    <Choices label="Cast to" options={animalOptions} value={target} onChange={setTarget} />
    <JavaSample>{result.code}</JavaSample>
    <ObjectGraph description={result.message}
      rows={result.originalIdentity ? [references, [{ id: 'actual', title: result.originalIdentity }]] : [references]}
      edges={result.originalIdentity ? [{ from: 'a', to: 'actual' }, ...(result.resultIdentity ? [{ from: 'result', to: 'actual' }] : [])] : []} />
    <div className={`sim-stage ${result.succeeds ? 'pass' : 'fail'}`} role="status">
      <strong>{result.succeeds ? 'Cast succeeds' : 'Cast fails at runtime'}</strong>
      <p>{result.message}</p>
      <p>Compile-time compatibility: {result.compiles ? 'allowed' : 'rejected'}. The source expression has type <code>Animal</code>.</p>
      <p><code>a instanceof {target}</code> is <code>{String(result.instanceOf)}</code>.</p>
    </div>
  </SimulationShell>
}

export function ConstructorDispatch() {
  const [step, setStep] = useState(0)
  const current = constructorDispatchSteps[step]
  const last = constructorDispatchSteps.length - 1
  return <SimulationShell title="Constructor dispatch trace" instruction="Supplementary trace of the single Child object while its superclass constructor runs.">
    <ol className="java-oop-timeline" aria-label="Constructor dispatch steps">
      {constructorDispatchSteps.map(({ stage }, index) => <li key={stage} aria-current={index === step ? 'step' : undefined}>{stage}</li>)}
    </ol>
    <div className="sim-controls">
      <button className="button" type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous step</button>
      <button className="button primary" type="button" disabled={step === last} onClick={() => setStep(step + 1)}>Next step</button>
      <StepPlayback step={step} last={last} onStep={setStep}/>
      <ResetButton onClick={() => setStep(0)} />
    </div>
    <div className="sim-stage" role="status"><strong>{current.stage}</strong><code>{current.line}</code>
      <p>{current.detail}</p><p><code>Child #1 · number = {current.value}</code></p></div>
    <SimConsole>{current.output || 'Waiting for output'}</SimConsole>
    <details className="java-oop-section"><summary>Reveal output and explanation</summary>
      <p><strong>Output</strong> <code>0</code></p>
      <p>The Parent constructor calls the override on the actual Child object. The field still contains its default value because the Child initializer runs after the Parent constructor returns.</p>
    </details>
  </SimulationShell>
}
