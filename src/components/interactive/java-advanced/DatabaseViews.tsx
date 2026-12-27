import { useState } from 'react'
import { Action, ResetButton, SimulationShell } from '../java-core-next/controls'

type Outcome = 'Committed' | 'Failed' | 'Undone' | 'Skipped'

export function Batch() {
  const [pending, queue] = useState(0)
  const [fail, setFail] = useState(false)
  const [transaction, setTransaction] = useState(true)
  const [result, setResult] = useState<{ items: Outcome[]; total: number; run: number }>({items: [], total: 0, run: 0})

  function execute() {
    const failed = fail && pending >= 3
    const items = Array.from({length: pending}, (_, i): Outcome => {
      if (!failed) return 'Committed'
      if (i === 2) return 'Failed'
      if (i > 2) return 'Skipped'
      return transaction ? 'Undone' : 'Committed'
    })
    setResult({items, total: result.total + items.filter(x => x === 'Committed').length, run: result.run + 1})
    queue(0)
  }
  const rows = pending ? Array<string>(pending).fill('Queued') : result.items
  return <SimulationShell title="Batch-processing visualizer" instruction="Queue several parameter sets and choose whether the demonstration groups them in one transaction.">
    <label><input type="checkbox" checked={fail} onChange={e => setFail(e.target.checked)}/> Third item fails</label>
    <label><input type="checkbox" checked={transaction} onChange={e => setTransaction(e.target.checked)}/> All-or-nothing transaction</label>
    <div className="sim-controls">
      <Action disabled={pending===10} onClick={() => queue(pending+1)}>addBatch()</Action>
      <Action disabled={!pending} onClick={execute}>executeBatch()</Action>
      <ResetButton onClick={() => {queue(0); setResult({items: [], total: 0, run: 0}); setFail(false); setTransaction(true)}}/>
    </div>
    <div className="batch-tally">
      <span>Queued parameter sets <b>{pending}</b></span><span>Committed inserts <b>{result.total}</b></span>
    </div>
    {!!rows.length && <ol className="batch-strip" aria-label={pending?'Queued inserts':'Last execution'}>
      {rows.map((item,i) => <li key={result.run+'-'+i+item} data-outcome={item} style={{animationDelay: (pending?0:i*85)+'ms'}}>
        <small>#{i+1}</small>{item}
      </li>)}
    </ol>}
    <p role="status">{pending ? 'Next batch · '+(transaction?'one transaction':'independent commits') :
      !result.run ? 'Queue three or more rows to try a failure.' :
      result.items.includes('Undone') ? 'Row 3 failed. Rolling back also removed rows 1 and 2.' :
      result.items.includes('Failed') ? 'Row 3 failed. Rows 1 and 2 had already committed.' :
      'All queued inserts completed.'}</p>
    <p>Real driver continuation and update-count rules vary. Handle BatchUpdateException and use a transaction when atomicity is required.</p>
  </SimulationShell>
}

export function ProbeStrip({target, values, visited, indexed}:{
  target:number; values:number[]; visited:number[]; indexed:boolean
}) {
  const last = visited.at(-1)
  return <ol className="probe-strip" aria-label="Search space">
    {values.map(id => {
      const visit = visited.indexOf(id)
      const ruledOut = indexed && visited.some(p => p < target ? id <= p : p > target && id >= p)
      return <li key={id} aria-current={last===id?'step':undefined}
        data-status={last===id && id===target ? 'found' : ruledOut || visit>=0 ? 'excluded' : 'possible'}>
        <b>{id}</b><small>{visit>=0?'#'+(visit+1):ruledOut?'×':'·'}</small>
      </li>
    })}
  </ol>
}

export function Withdrawal({balance,a,b,atomic}:{balance:number;a:number|null;b:number|null;atomic:boolean}) {
  return <div className="write-preview" role="group" aria-label="Withdrawal preview">
    {[a,b].map((value,i) => {
      const stale = value!==null && value!==balance && !atomic
      const source = atomic ? balance : value
      return <div key={i} data-conflict={stale}>
        <small>{i?'B':'A'} · {value===null?'waiting':atomic?'current row':stale?'stale copy':'local copy'}</small>
        <b key={String(source)}>{value===null || source===null?'Read first':'₹'+source+' − 100 → ₹'+(source-100)}</b>
      </div>
    })}
  </div>
}
