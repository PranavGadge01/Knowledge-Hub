import type { ReactNode } from 'react'
import { SimulationShell } from '../java-fundamentals/SimulationShell'
import { ResetButton, StepControls } from '../java-core/Controls'

export { SimulationShell, ResetButton, StepControls }
export { Action, JavaSample, Metrics, Select, SimConsole, Slider, Slots } from '../java-core/Controls'

export function NumberField({ label, value, min, max, step = 1, onChange }: {
  label: string; value: number; min: number; max: number; step?: number; onChange: (value: number) => void
}) {
  return <label className="jn-field">{label}<input type="number" value={value} min={min} max={max} step={step}
    onChange={event => onChange(Math.max(min, Math.min(max, Number(event.target.value) || 0)))} /></label>
}

export function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return <label className="jn-field">{label}<input value={value} onChange={event => onChange(event.target.value)} /></label>
}

export function Stage({ title, children }: { title: string; children: ReactNode }) {
  return <div className="jn-stage"><strong>{title}</strong><div>{children}</div></div>
}

export function Pill({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral'|'good'|'wait'|'bad' }) {
  return <span className={'jn-pill jn-' + tone}>{children}</span>
}
