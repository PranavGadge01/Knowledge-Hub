import { useContext, useState } from 'react'
import { MotionPaused } from '../../home/motion'
import { StepPlayback } from '../../content/StepPlayback'
import { studentTrace } from './student-trace'
import './student-trace.css'

const programs = [studentTrace(false), studentTrace(true)]
const options = ['70 1', '75 1', '70 2', '75 2', 'Compilation error']

export function StudentTrace() {
  const [mode, setMode] = useState(0)
  const [answer, setAnswer] = useState('')
  const [step, setStep] = useState(0)
  const paused = useContext(MotionPaused)
  const trace = programs[mode]
  const frame = trace[step]
  const expected = trace.at(-1)!.output
  const last = trace.length - 1
  const code = [
    'public class Student {', '  static int count;', '  static Student saved;', '  int marks;',
    '  Student(int marks) {', '    this.marks = marks;', '    count++;', '  }',
    '  void bonus() { marks += 5; }', '  public static void main(String[] args) {',
    '    Student a;', '    a = new Student(70);', mode ? '    Student b = new Student(70);' : '    Student b = a;',
    '    b.bonus();', '    System.out.println(a.marks + " " + count);',
    '    saved = b;', '    b = null;', '    a = null;', '    saved = null;', '  }', '}',
  ]
  function restart(choice: number) {
    setStep(0)
    setAnswer('')
    setMode(choice)
  }
  return <section className="student-trace" aria-label="Student memory trace">
    <div className="trace-setup">
      <label>Change line 13
        <select value={mode} onChange={e => restart(Number(e.target.value))}>
          <option value={0}>Student b = a;</option>
          <option value={1}>Student b = new Student(70);</option>
        </select>
      </label>
      <div>Predict the output after <code>b.bonus()</code> · <a download="Student.java"
        href={'data:text/plain;charset=utf-8,' + encodeURIComponent(code.join('\n') + '\n')}>Download Student.java</a></div>
      <div className="trace-actions">{options.map(value =>
        <button type="button" key={value} aria-pressed={answer === value} onClick={() => {
          setAnswer(value)
          setStep(0)
        }}>{value}</button>)}</div>
      <div role="status">{answer && (answer === expected ? 'Correct · ' : 'Actual output · ') + expected + '. ' +
        (mode ? 'Only B changes. A stays at 70 and count reaches 2.' : 'Both locals reach A. Its marks rise to 75 and count stays at 1.')}</div>
    </div>
    {answer && <>
      <div className="trace-board">
        <div className="trace-code" aria-label="Student.java">
          {code.map((line, index) => <div key={index} aria-current={index+1 === frame.line ? 'step' : undefined}>
            <span aria-hidden>{index+1}</span>{line}
          </div>)}
        </div>
        <div className="trace-memory">
          <div><strong>Stack · main thread</strong>
            {frame.frame && <div className="trace-top" key={frame.frame.name}>{frame.frame.name} · this → {frame.frame.receiver}</div>}
            {frame.collected ? 'main returned' : <div>main{frame.a && ' · a → ' + frame.a}{frame.b && ' · b → ' + frame.b}</div>}
          </div>
          <div><strong>Heap · Student instances</strong>
            {!frame.objects.length && (frame.collected ? 'Reclaimed in this run' : 'None yet')}
            {frame.objects.map(obj => <div key={obj.id + obj.marks + obj.path} className="trace-object" data-eligible={obj.path === 'eligible'}>
              <b>{obj.id}</b> · marks {obj.marks} · {obj.path}
            </div>)}
          </div>
          <div><strong>Heap · Student.class</strong>
            <div key={frame.count + frame.saved} className="trace-values">count = {frame.count} · saved → {frame.saved}</div>
          </div>
          <div><strong>Metaspace · HotSpot</strong>Student field descriptions, constructor and bonus metadata</div>
          <div><strong>Console</strong>{frame.output || '—'}</div>
        </div>
      </div>
      <div className="trace-note" role="status" aria-atomic="true"><b>{step+1} / {last+1}</b> · Line {frame.line} · {frame.note}</div>
      <div className="trace-actions" key={answer}>
        <button type="button" disabled={!step} onClick={() => setStep(step-1)}>Previous</button>
        <button type="button" disabled={step===last} onClick={() => setStep(step+1)}>Next step</button>
        {!paused && <StepPlayback step={step} last={last} onStep={setStep} />}
        <button type="button" onClick={() => restart(mode)}>Reset</button>
      </div>
    </>}
  </section>
}
