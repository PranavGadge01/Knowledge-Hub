import { StepPlayback } from '../../content/StepPlayback'
import type { ReactNode } from 'react'
import { ObjectGraph, type GraphNode } from '../java-oop/late/Graph'
export { Choices, JavaSample, ResetButton, SimConsole, Slider } from '../java-oop/late/Controls'

export function Select<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: readonly T[]; onChange: (value: T) => void
}) {
  return <label className="java-oop-input">{label}
    <select value={value} onChange={event => onChange(event.target.value as T)}>
      {options.map(option => <option key={option}>{option}</option>)}
    </select>
  </label>
}

export function Input({ label, value, onChange, maxLength = 100 }: {
  label: string; value: string; onChange: (value: string) => void; maxLength?: number
}) {
  return <label className="java-oop-input">{label}
    <input value={value} onChange={event => onChange(event.target.value)} maxLength={maxLength} />
  </label>
}

export function Action({ children, onClick, disabled }: {
  children: ReactNode; onClick: () => void; disabled?: boolean
}) {
  return <button type="button" className="button" onClick={onClick} disabled={disabled}>{children}</button>
}

export function StepControls({ step, last, onStep, runAll = false }: {
  step: number; last: number; onStep: (step: number) => void; runAll?: boolean
}) {
  return <div className="sim-controls">
    <div className="step-meter"><progress aria-label="Simulation progress" max={last+1} value={step+1}/><span>{step+1} / {last+1}</span></div>
    <Action onClick={() => onStep(0)}>Reset</Action>
    <Action onClick={() => onStep(step - 1)} disabled={step === 0}>Back</Action>
    <Action onClick={() => onStep(step + 1)} disabled={step === last}>Next step</Action>
    <StepPlayback step={step} last={last} onStep={onStep}/>
    {runAll && <Action onClick={() => onStep(last)} disabled={step === last}>Run all</Action>}
  </div>
}

export function Metrics({ rows }: { rows: readonly (readonly [string, ReactNode])[] }) {
  return <dl className="java-oop-metrics sim-stage" aria-live="polite">
    {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
  </dl>
}

export function Slots({ values, active = [], empty = 'Free' }: {
  values: readonly string[]; active?: readonly string[]; empty?: string
}) {
  return <ul className="java-core-slots">
    {values.map((value, i) => <li key={i} data-active={active.includes(value)}>{value || empty}</li>)}
  </ul>
}

export function ReferencePair({ left, right, target, separate, details }: {
  left: string; right: string; target: string; separate?: string; details?: string
}) {
  const ref = (id: string, title: string): GraphNode => ({ id, title, kind: 'reference' })
  const object = (id: string, title: string): GraphNode => ({ id, title, details: details ? [details] : undefined })
  return <ObjectGraph description={separate ? left + ' and ' + right + ' refer to separate objects.'
    : left + ' and ' + right + ' refer to the same object.'}
    rows={[[ref('left', left), ref('right', right)],
      separate ? [object('one',target), object('two',separate)] : [object('one',target)]]}
    edges={[{ from: 'left', to: 'one' }, { from: 'right', to: separate ? 'two' : 'one' }]} />
}

export function CapacityBar({ segments, total }: { segments: readonly (readonly [string, number])[]; total: number }) {
  return <div>
    <div className="java-core-capacity" aria-hidden="true">
      {segments.map(([label, amount], index) => <span key={label} data-segment={index} style={{ flex: amount / Math.max(1, total) }} />)}
    </div>
    <ul className="java-core-legend">{segments.map(([label, amount], index) =>
      <li key={label}><span data-segment={index} aria-hidden="true" />{label} {amount.toFixed(2)} MiB</li>)}</ul>
  </div>
}
