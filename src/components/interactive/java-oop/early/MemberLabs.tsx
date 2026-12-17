import { useId, useState } from 'react'
import { SimulationShell } from '../../java-fundamentals/SimulationShell'
import { CodeSample } from './controls'
import {
  accessContexts, accessModifiers, bankOpeningBalance, checkMemberAccess,
  objectSlotCount, openBankAccount, parseJavaLong, transact, updateObjectCount,
  type AccessContext, type AccessModifier, type BankOperation, type BankRejection,
} from './model'

export function StaticCounter() {
  const [count, setCount] = useState(0)
  return <SimulationShell title="Static object counter" instruction="Create instances and observe the class-associated field Student.count.">
    <div className="sim-stage" role="status"><strong>Student.count = {count}</strong>
      <span>{count} of {objectSlotCount} construction slots used</span>
    </div>
    <CodeSample label="Static field and constructor increment">{'static int count = 0;\n\nStudent(String name) {\n    this.name = name;\n    count++;\n}'}</CodeSample>
    <ol className="oop-counter-slots" aria-label="Student object construction slots">
      {Array.from({ length: objectSlotCount }, (_, index) => <li key={index} className={index < count ? 'sim-panel violet' : 'sim-panel'}>
        <strong>Slot {index + 1}</strong><span>{index < count ? `Student ${index + 1}` : 'Not created'}</span>
      </li>)}
    </ol>
    <div className="sim-controls">
      <button type="button" className="button primary" disabled={count === objectSlotCount}
        onClick={() => setCount(current => updateObjectCount(current, 'create'))}>Create object</button>
      <button type="button" className="button" onClick={() => setCount(current => updateObjectCount(current, 'reset'))}>Reset simulation</button>
    </div>
    <p>Each successful constructor execution increments the same field. This example tracks construction events regardless of later reachability. Concurrent <code>count++</code> operations can lose updates because the increment is not atomic.</p>
  </SimulationShell>
}

const contexts = Object.keys(accessContexts) as AccessContext[]

export function AccessChecker() {
  const nameId = useId()
  const [modifier, setModifier] = useState<AccessModifier>('protected')
  const [context, setContext] = useState<AccessContext>('child')
  const outcome = checkMemberAccess(modifier, context)
  return <SimulationShell title="Access modifier checker" instruction="Choose a modifier and an access site to see whether the field is accessible.">
    <div className="oop-fields"><label>Member access modifier
      <select value={modifier} onChange={event => setModifier(event.target.value as AccessModifier)}>
        {accessModifiers.map(choice => <option key={choice}>{choice}</option>)}
      </select>
    </label></div>
    <fieldset className="oop-options">
      <legend>Access from</legend>
      {contexts.map(choice => <label key={choice}>
        <input type="radio" name={nameId} checked={choice === context} onChange={() => setContext(choice)} />
        <span>{accessContexts[choice]}</span>
      </label>)}
    </fieldset>
    <div className={`sim-stage ${outcome.allowed ? 'pass' : 'fail'}`} role="status">
      <strong>{outcome.allowed ? 'Access permitted' : 'Access denied'}</strong><p>{outcome.explanation}</p>
    </div>
    <CodeSample label="Representative Java access">{outcome.code}</CodeSample>
    <p>This model uses an ordinary instance field and an accessible declaring class. Nested-class access rules and module boundaries can change which code has access.</p>
  </SimulationShell>
}

const bankFeedback: Record<BankRejection, string> = {
  'invalid-long': 'Enter a whole number within the signed Java long range.',
  'invalid-deposit': 'IllegalArgumentException: Deposit must be positive.',
  'invalid-withdrawal': 'Withdrawal returned false. The amount must be positive.',
  'insufficient-funds': 'Withdrawal returned false. Available funds are lower than the requested amount.',
  overflow: 'ArithmeticException: the deposit would overflow a Java long.',
}
const indianNumber = new Intl.NumberFormat('en-IN')
function rupees(value: bigint) {
  return `₹${indianNumber.format(value)}`
}

function newAccountLab() {
  return {
    account: openBankAccount(),
    feedback: `Account opened with ${rupees(bankOpeningBalance)}.`,
    rejected: false,
  }
}

export function BankAccountLab() {
  const [state, setState] = useState(newAccountLab)
  const [input, setInput] = useState('500')
  const amount = parseJavaLong(input)

  function execute(operation: BankOperation) {
    setState(current => {
      const outcome = transact(current.account, operation, amount)
      if (outcome.rejection) return {
        account: outcome.account,
        feedback: bankFeedback[outcome.rejection] + ' The balance is unchanged.',
        rejected: true,
      }
      return {
        account: outcome.account,
        feedback: operation === 'deposit' ? `Deposited ${rupees(outcome.amount)}.` : `Withdrawal returned true. Withdrew ${rupees(outcome.amount)}.`,
        rejected: false,
      }
    })
  }

  return <SimulationShell title="BankAccount encapsulation lab" instruction="Change the balance through deposit and withdrawal operations.">
    <div className="sim-panel violet"><strong>Current balance</strong>
      <output className="oop-account-balance">{rupees(state.account.balance)}</output>
    </div>
    <div className="oop-fields">
      <label>Transaction amount (₹)
        <input value={input} onChange={event => setInput(event.target.value)}
          inputMode="text" maxLength={20} aria-invalid={amount === null} autoComplete="off" />
      </label>
    </div>
    <div className="sim-controls">
      <button type="button" className="button primary" onClick={() => execute('deposit')}>Deposit</button>
      <button type="button" className="button" onClick={() => execute('withdraw')}>Withdraw</button>
      <button type="button" className="button" onClick={() => { setState(newAccountLab()); setInput('500') }}>Reset account</button>
    </div>
    <div className={state.rejected ? 'sim-stage fail' : 'sim-stage'} role="status">{state.feedback}</div>
    <p>Amounts are whole rupees. The lab models the validation and exact <code>long</code> arithmetic in EncapsulationDemo.java.</p>
  </SimulationShell>
}
