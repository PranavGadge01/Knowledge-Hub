import { useState } from 'react'
import './student-trace.css'

// The lab uses the exact two instructions in ClassState.Student.bonus.
// Each click is a single, completed, sequential call.
export function ClassState() {
  const [size, setSize] = useState(2)
  const [awards, setAwards] = useState([0, 0])
  const [receiver, setReceiver] = useState<number | null>(null)
  const total = awards[0] + awards[1]
  function reset(n: number) {
    setSize(n)
    setAwards([0,0])
    setReceiver(null)
  }
  const name = receiver === 0 ? 'first' : 'second'
  return <section className="student-trace class-state" aria-label="One loaded class and its instances">
    <div className="trace-setup">
      <label>New roster
        <select value={size} onChange={e => reset(Number(e.target.value))}>
          <option value={2}>2 students</option>
          <option value={100}>100 students</option>
        </select>
      </label>
      <div className="class-facts">
        <div><strong>Metaspace · field description</strong><code>static int count</code></div>
        <div><strong>Heap · one class mirror</strong><span key={total} className="trace-values">count = {100 + total}</span></div>
      </div>
      <strong>Heap · {size} distinct instances</strong>
      <div className="roster-dots" aria-hidden="true">
        {Array.from({length:size}, (_,i) => <span key={i} data-selected={receiver === i}>{i < 2 ? i + 1 : ''}</span>)}
      </div>
      <div className="roster-controls">
        {['first','second'].map((student,i) => <div key={student}>
          <div>{i+1} · {student}.marks = {70 + 5*awards[i]}</div>
          <button type="button" onClick={() => {
            setReceiver(i)
            setAwards(previous => previous.map((n,index) => n + Number(i === index)))
          }}>{student}.bonus()</button>
        </div>)}
      </div>
      <div role="status" aria-atomic="true">{receiver === null
        ? 'Each student starts at 70. The shared count starts at 100. Call bonus on either of the first two students.'
        : 'Call ' + total + ' · this → ' + name + '. Its marks rose to ' + (70 + 5*awards[receiver]) +
          '. The single count rose to ' + (100 + total) + '. The frame has returned.'}</div>
      <div className="trace-actions"><button type="button" onClick={() => reset(size)}>Reset roster</button></div>
    </div>
  </section>
}
