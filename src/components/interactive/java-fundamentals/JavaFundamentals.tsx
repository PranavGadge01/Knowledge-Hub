import { Component, use, type ReactNode } from 'react'
import type { AdvancedSimulationId } from './AdvancedSimulations'

let modules: Promise<[
  typeof import('./BasicsSimulations') | null,
  typeof import('./AdvancedSimulations') | null,
]> | undefined

export function loadJavaFundamentals() {
  modules ??= Promise.all([
    import('./BasicsSimulations').catch(() => null),
    import('./AdvancedSimulations').catch(() => null),
  ])
  return modules
}
const advancedIds = [
  'array-editor', 'array-search', 'bubble-sort', 'matrix-addition', 'method-anatomy',
  'call-stack', 'overload-resolution', 'pass-by-value', 'factorial', 'student-result-analyzer',
] satisfies AdvancedSimulationId[]

class SimulationBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) return <div className="sim-stage" role="status">This simulation could not load. Reload the page to retry.</div>
    return this.props.children
  }
}

export function JavaFundamentals({ id }: { id: string }) {
  const [basicModule, advancedModule] = use(loadJavaFundamentals())
  const advanced = advancedIds.find(value => value === id)
  const Fallback = <div className="sim-stage" role="status">This simulation could not load. Reload the page to retry.</div>
  return <SimulationBoundary key={id}>
    {advanced
      ? advancedModule ? <advancedModule.default id={advanced} /> : Fallback
      : basicModule ? <basicModule.default id={id} /> : Fallback}
  </SimulationBoundary>
}
