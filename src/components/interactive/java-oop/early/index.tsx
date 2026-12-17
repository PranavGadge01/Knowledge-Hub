import { ConstructorSelection, InitializationOrder, ThisShadowing } from './ConstructorLabs'
import { AccessChecker, BankAccountLab, StaticCounter } from './MemberLabs'
import { ObjectCopying, ObjectIdentity } from './ReferenceLabs'
import './early.css'

const simulations = {
  'object-identity': ObjectIdentity,
  'constructor-selection': ConstructorSelection,
  'this-shadowing': ThisShadowing,
  'initialization-order': InitializationOrder,
  'object-copying': ObjectCopying,
  'static-counter': StaticCounter,
  'access-checker': AccessChecker,
  'bank-account': BankAccountLab,
}

export type EarlyOopSimulationId = keyof typeof simulations
export default function EarlyOopSimulation({ id }: { id: EarlyOopSimulationId }) {
  const Simulation = simulations[id]
  return <Simulation />
}
