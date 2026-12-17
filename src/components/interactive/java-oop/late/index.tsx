import { DefaultMethodConflict, PaymentImplementations } from './Contracts'
import { ConstructorDispatch, DynamicDispatch, ReferenceCasting } from './MethodRuns'
import { ObjectEquality, OwnershipVisualizer } from './Objects'
import { GradingStrategy, SchoolProjectExplorer } from './School'

const simulations = {
  'dynamic-dispatch': DynamicDispatch,
  'reference-casting': ReferenceCasting,
  'constructor-dispatch': ConstructorDispatch,
  'payment-implementations': PaymentImplementations,
  'default-method-conflict': DefaultMethodConflict,
  ownership: OwnershipVisualizer,
  'object-equality': ObjectEquality,
  'grading-strategy': GradingStrategy,
  'school-project-explorer': SchoolProjectExplorer,
}

export function JavaOopLate({ id }: { id: string }) {
  if (!Object.hasOwn(simulations, id)) throw new Error(`Unknown Java OOP simulation: ${id}`)
  const Simulation = simulations[id as keyof typeof simulations]
  return <Simulation />
}
