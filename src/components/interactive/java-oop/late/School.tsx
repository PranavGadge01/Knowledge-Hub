import { useState, type FormEvent } from 'react'
import { SimulationShell } from '../../java-fundamentals/SimulationShell'
import { parseInt32 } from '../../models'
import { Choices, JavaSample, ResetButton, SimConsole, Slider } from './Controls'
import { ObjectGraph, type GraphEdge } from './Graph'
import {
  addSchoolStudent, amitMarks, changeSourceMark, evaluateStrategy, initialSchool, parseSchoolMarks,
  prepareSchoolStudent, schoolReport, strategyClass, strategyOptions, type Strategy,
} from './school-model'

function SchoolGraph({ strategy, student }: { strategy: Strategy; student?: { id: number; inClassroom: boolean } }) {
  const implementation = strategyClass[strategy]
  const studentTitle = student ? `Student #${student.id}` : 'Student'
  const inClassroom = student?.inClassroom ?? true
  const membership = inClassroom ? 'In Classroom' : 'Awaiting insertion'
  const edges: GraphEdge[] = [
    { from: 'classroom', to: 'policy' },
    { from: 'student', to: 'result', style: 'composition' },
    { from: 'result', to: 'policy' },
  ]
  if (inClassroom) edges.push({ from: 'classroom', to: 'student', style: 'aggregation' })
  return <ObjectGraph description={`Classroom receives ${implementation} through GradingPolicy. ${studentTitle} is ${inClassroom ? 'in Classroom' : 'awaiting insertion'} and owns a Result. Result passes a copy of its marks to GradingPolicy.`}
    rows={[[{ id: 'classroom', title: 'Classroom', details: ['Receives a policy'] }, { id: 'policy', title: 'GradingPolicy', details: [implementation], kind: 'type' }],
      [{ id: 'student', title: studentTitle, details: [membership] }, { id: 'result', title: 'Result', details: ['Owns a marks copy'] }]]}
    edges={edges} />
}

export function GradingStrategy() {
  const [strategy, setStrategy] = useState<Strategy>('standard')
  const [marks, setMarks] = useState<number[]>([...amitMarks])
  const result = evaluateStrategy(marks, strategy)
  return <SimulationShell title="Grading strategy experiment" instruction="Replace the grading implementation or move a subject slider to exercise the grading policy.">
    <Choices label="Grading policy" options={strategyOptions} value={strategy} onChange={setStrategy} />
    <div className="java-oop-marks">{marks.map((mark, index) => <Slider key={index} label={`Subject ${index + 1} mark`} value={mark} min={0} max={100}
      onChange={value => setMarks(previous => previous.map((entry, position) => index === position ? value : entry))} />)}</div>
    <JavaSample>{`Classroom classroom = new Classroom(new ${strategyClass[strategy]}());`}</JavaSample>
    <dl className="java-oop-metrics sim-stage" aria-live="polite">
      <div><dt>Average</dt><dd>{result.average}%</dd></div>
      <div><dt>{strategy === 'standard' ? 'Grade' : 'Policy result'}</dt><dd>{result.grade}</dd></div>
    </dl>
    <SchoolGraph strategy={strategy} />
  </SimulationShell>
}

const types = [
  ['Person', 'Validates the name and defines the abstract role() contract.'],
  ['Student', 'Extends Person, validates the roll number and builds a Result. The role() call returns Student.'],
  ['Result', 'Validates and copies the marks. It gives the grading policy a separate copy.'],
  ['Classroom', 'Aggregates existing Student objects and uses its injected grading policy for reports.'],
  ['GradingPolicy', 'Defines grade(int[] marks). Classroom can receive any implementation of this interface.'],
] as const

export function SchoolProjectExplorer() {
  const [school, setSchool] = useState(initialSchool)
  const [strategy, setStrategy] = useState<Strategy>('standard')
  const [inspectedType, setInspectedType] = useState<typeof types[number][0]>('Person')
  const [selectedId, setSelectedId] = useState(1)
  const [name, setName] = useState('')
  const [roll, setRoll] = useState('103')
  const [marks, setMarks] = useState('85, 90, 76')
  const [feedback, setFeedback] = useState<{ text: string; invalid?: boolean }>()
  const selected = school.students.find(({ student }) => student.id === selectedId)!
  const report = schoolReport(school.classroom, strategy)

  function prepareStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      const next = prepareSchoolStudent(school, parseInt32(roll) ?? Number.NaN, name, parseSchoolMarks(marks))
      setSchool(next)
      setSelectedId(next.students.length)
      setFeedback({ text: `Student ${name} is ready to add to Classroom.` })
    } catch (error) {
      setFeedback({ text: error instanceof Error ? error.message : 'Unable to create Student.', invalid: true })
    }
  }

  function reset() {
    setSchool(initialSchool())
    setStrategy('standard')
    setInspectedType('Person')
    setSelectedId(1)
    setName('')
    setRoll('103')
    setMarks('85, 90, 76')
    setFeedback(undefined)
  }

  return <SimulationShell title="SchoolApp project explorer" instruction="Supplementary browser exercise. Create a Student, examine its Result, and add the Student to a Classroom.">
    <Choices label="Inspect a project type" options={types.map(([type]) => [type, type])} value={inspectedType} onChange={setInspectedType} />
    <div className="sim-stage" role="status"><strong>{inspectedType}</strong><p>{types.find(([type]) => type === inspectedType)?.[1]}</p></div>
    <form onSubmit={prepareStudent} noValidate>
      <div className="java-oop-fields">
        <label className="java-oop-input">Student name<input value={name} maxLength={64} onChange={event => setName(event.target.value)} /></label>
        <label className="java-oop-input">Roll number<input value={roll} maxLength={11} inputMode="numeric" onChange={event => setRoll(event.target.value)} /></label>
        <label className="java-oop-input">Marks separated by commas<input value={marks} maxLength={400} onChange={event => setMarks(event.target.value)} /></label>
      </div>
      <button type="submit" className="button">Create Student</button>
    </form>
    <p className="sim-caption">The browser form allows 64 characters for a name and 400 for the comma-separated marks.</p>
    <div className="java-oop-fields">
      <label className="java-oop-input">Select Student
        <select value={selectedId} onChange={event => { setSelectedId(Number(event.target.value)); setFeedback(undefined) }}>
          {school.students.map(({ student }) => <option key={student.id} value={student.id}>{student.name} · Student #{student.id}</option>)}
        </select>
      </label>
      <Slider label="Change first mark in the source array" value={selected.sourceMarks[0]} min={0} max={100}
        onChange={mark => setSchool(previous => changeSourceMark(previous, selectedId, mark))} />
    </div>
    <dl className="java-oop-metrics sim-stage" aria-live="polite">
      <div><dt>External source marks</dt><dd>{selected.sourceMarks.join(', ')}</dd></div>
      <div><dt>Result’s internal marks</dt><dd>{selected.student.result.describeMarks()}</dd></div>
    </dl>
    <button type="button" className="button" onClick={() => {
      setSchool(previous => addSchoolStudent(previous, selected.student))
      setFeedback({ text: `Added ${selected.student.name} to Classroom.` })
    }}>Add selected Student to Classroom</button>
    {feedback && <div className={`sim-stage ${feedback.invalid ? 'fail' : 'pass'}`} role="status">{feedback.text}</div>}
    <Choices label="Classroom grading policy" options={strategyOptions} value={strategy} onChange={setStrategy} />
    <SimConsole label="Classroom report">{report}</SimConsole>
    <SchoolGraph strategy={strategy} student={{ id: selected.student.id, inClassroom: school.classroom.includes(selected.student) }} />
    <ResetButton onClick={reset} />
  </SimulationShell>
}
