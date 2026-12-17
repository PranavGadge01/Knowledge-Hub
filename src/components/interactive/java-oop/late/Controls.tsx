import { RotateCcw, Terminal } from 'lucide-react'
import type { ReactNode } from 'react'
import { CodeBlock } from '../../../content/Code'

export function Choices<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (value: T) => void
}) {
  return <fieldset className="java-oop-controls">
    <legend>{label}</legend>
    <div className="sim-controls">{options.map(([key, text]) => <button type="button" key={key}
      className={`button${value === key ? ' selected' : ''}`} aria-pressed={value === key} onClick={() => onChange(key)}>{text}</button>)}</div>
  </fieldset>
}

export function Slider({ label, value, min, max, onChange, disabled = false }: {
  label: string; value: number; min: number; max: number; onChange: (value: number) => void; disabled?: boolean
}) {
  return <label className="java-oop-slider"><span>{label}</span><strong aria-hidden="true">{value}</strong>
    <input aria-label={label} type="range" min={min} max={max} value={value} disabled={disabled} onChange={event => onChange(Number(event.target.value))} />
  </label>
}

export function SimConsole({ children, label = 'Simulated console' }: { children: ReactNode; label?: string }) {
  return <div className="console" aria-live="polite"><strong><Terminal size={14} aria-hidden="true" />{label}</strong><pre>{children}</pre></div>
}

export function JavaSample({ children }: { children: string }) {
  return <CodeBlock data-source={children} data-language="java"><code>{children}</code></CodeBlock>
}

export function ResetButton({ onClick }: { onClick: () => void }) {
  return <button type="button" className="button" onClick={onClick}><RotateCcw size={15} aria-hidden="true" /> Reset</button>
}
