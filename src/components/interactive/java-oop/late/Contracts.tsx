import { useState } from 'react'
import { SimulationShell } from '../../java-fundamentals/SimulationShell'
import { Choices, JavaSample, SimConsole } from './Controls'
import { ObjectGraph } from './Graph'
import { defaultResolutions, paymentCheckout, resolveDefaults, type DefaultResolution, type Provider } from './behavior-model'

const providers = [['UPI', 'UPI'], ['Card', 'Card'], ['Cash', 'Cash']] as const

export function PaymentImplementations() {
  const [provider, setProvider] = useState<Provider>('UPI')
  const [amount, setAmount] = useState('500')
  const [executed, setExecuted] = useState(false)
  const result = paymentCheckout(provider, amount === '' ? Number.NaN : Number(amount))
  return <SimulationShell title="Interface and implementation simulator" instruction="Inject a Payment implementation into Checkout and simulate an order.">
    <Choices label="Payment implementation" options={providers} value={provider} onChange={value => { setProvider(value); setExecuted(false) }} />
    <label className="java-oop-input">Order amount (whole rupees)
      <input type="number" step="1" min={-2147483648} max={2147483647} value={amount} aria-invalid={executed && !result.valid}
        onChange={event => { setAmount(event.target.value); setExecuted(false) }} />
    </label>
    <ObjectGraph description={`Checkout's constructor takes the Payment interface. The payment reference points to a ${result.implementation} object.`}
      rows={[[{ id: 'checkout', title: 'Checkout object', details: ['completeOrder(amount)'] }],
        [{ id: 'payment', title: 'Payment interface', details: ['pay(amount)'], kind: 'type' }],
        [{ id: 'implementation', title: result.implementation, details: ['Injected implementation'] }]]}
      edges={[{ from: 'checkout', to: 'payment' }, { from: 'payment', to: 'implementation' }]} />
    <JavaSample>{result.code}</JavaSample>
    <button type="button" className="button primary" onClick={() => setExecuted(true)}>Simulate checkout</button>
    {executed && !result.valid
      ? <div className="sim-stage fail" role="status"><strong>Order rejected</strong><p>{result.error}</p></div>
      : <SimConsole>{executed ? result.output : 'Ready to process order'}</SimConsole>}
    <p className="sim-caption">The constructor accepts the same Payment contract for all three implementations. This experiment models local Java behavior.</p>
  </SimulationShell>
}

export function DefaultMethodConflict() {
  const [resolution, setResolution] = useState<DefaultResolution>('none')
  const result = resolveDefaults(resolution)
  return <SimulationShell title="Default-method conflict resolver" instruction="Choose how Class C resolves the two unrelated default implementations of show().">
    <ObjectGraph description={`Class C implements interfaces A and B. ${result.compiles ? result.label : 'Both declare a default show() and the class has an unresolved conflict.'}`}
      rows={[[{ id: 'a', title: 'Interface A', details: ['default show() → A'], kind: 'type' },
        { id: 'b', title: 'Interface B', details: ['default show() → B'], kind: 'type' }],
      [{ id: 'c', title: 'Class C', details: [result.compiles ? 'Explicit override' : 'Unresolved conflict'], kind: result.compiles ? 'object' : 'error' }]]}
      edges={[{ from: 'c', to: 'a', style: 'realization' }, { from: 'c', to: 'b', style: 'realization' }]} />
    <Choices label="Resolution" options={defaultResolutions} value={resolution} onChange={setResolution} />
    <JavaSample>{result.code}</JavaSample>
    <div className={`sim-stage ${result.compiles ? 'pass' : 'fail'}`} role="status">
      <strong>Compilation result</strong>
      <p>{result.compiles ? 'Compiles with an explicit override.' : 'Error: unrelated defaults for show().'}</p>
    </div>
    {result.compiles && <SimConsole>{result.output}</SimConsole>}
  </SimulationShell>
}
