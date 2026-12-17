import { Component, use, type ReactNode } from 'react'
import type { EarlyOopSimulationId } from './early'

const earlyIds: readonly string[] = [
  'object-identity', 'constructor-selection', 'this-shadowing', 'initialization-order',
  'object-copying', 'static-counter', 'access-checker', 'bank-account',
] satisfies EarlyOopSimulationId[]

let modules: Promise<[
  typeof import('./early') | null,
  typeof import('./late') | null,
]> | undefined

export function loadJavaOop() {
  modules ??= Promise.all([import('./early').catch(() => null), import('./late').catch(() => null)])
  return modules
}

const unavailable = <div className="sim-stage" role="status">This simulation could not load. Reload the page to retry.</div>

class OopSimulationBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? unavailable : this.props.children
  }
}

export function JavaOop({ id }: { id: string }) {
  const [early, late] = use(loadJavaOop())
  return <OopSimulationBoundary key={id}>
    {earlyIds.includes(id)
      ? early ? <early.default id={id as EarlyOopSimulationId} /> : unavailable
      : late ? <late.JavaOopLate id={id} /> : unavailable}
  </OopSimulationBoundary>
}
