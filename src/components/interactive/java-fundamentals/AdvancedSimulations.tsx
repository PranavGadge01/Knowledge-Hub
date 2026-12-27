import { StepPlayback } from '../../content/StepPlayback'
import { useMemo, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Play, Plus, RotateCcw, Terminal, X } from 'lucide-react'
import { stepIndex } from '../models'
import { SimulationShell } from './SimulationShell'
import {
  addMatrices, analyzeMarks, arrayStatistics, assignArrayElement, bubbleSortTrace, factorialTrace,
  formatMarksReport, initialMarks, initialMatrixA, initialMatrixB, initialSort, maximumSubjects,
  overloadExamples, passByValueTrace, passPrograms, passingMark, projectDefaults, readDecimalInt,
  searchTrace, searchValues, stackDemoTrace, stackSource, type PassMode, type SearchMode,
} from './advanced-model'
import './advanced-simulations.css'

function Simulation({ title, instruction, children }: { title: string; instruction: string; children: ReactNode }) {
  return <SimulationShell title={title} instruction={instruction} className="java-advanced">{children}</SimulationShell>
}

function Reset({ onClick }: { onClick: () => void }) {
  return <button className="button" type="button" onClick={onClick}><RotateCcw size={15} /> Reset</button>
}

function TraceControls({ stage, last, onSelect, onReset, nextLabel = 'Next step', runAll = false }: {
  stage: number; last: number; onSelect: (stage: number) => void; onReset?: () => void; nextLabel?: string; runAll?: boolean
}) {
  return <div className="sim-controls">
    <button className="button" type="button" disabled={stage === 0} onClick={() => onSelect(stepIndex(stage, -1, last))}><ArrowLeft size={15} /> Previous</button>
    <button className="button primary" type="button" disabled={stage >= last} onClick={() => onSelect(stepIndex(stage, 1, last))}>{nextLabel} <ArrowRight size={15} /></button>
    <StepPlayback step={stage} last={last} onStep={onSelect}/>
    {runAll && <button className="button" type="button" disabled={stage >= last} onClick={() => onSelect(last)}><Play size={15} /> Run all</button>}
    <Reset onClick={onReset ?? (() => onSelect(0))} />
  </div>
}

function Console({ title = 'Simulated console', children }: { title?: string; children: ReactNode }) {
  return <div className="console" role="status"><strong><Terminal size={14} /> {title}</strong><pre>{children}</pre></div>
}

type CellState = 'active' | 'eliminated' | 'sorted'

function ArrayCells({ name, values, status, onSelect }: {
  name: string; values: readonly number[]; status?: (index: number) => CellState | undefined; onSelect?: (index: number) => void
}) {
  return <ul className="java-array-cells" aria-label={name}>
    {values.map((value, index) => {
      const state = status?.(index)
      const label = <><small>{name}[{index}]</small><code>{value}</code></>
      return <li className={state} key={index}>{onSelect
        ? <button type="button" aria-pressed={state === 'active'} onClick={() => onSelect(index)}>{label}</button>
        : <div>{label}{state && <span className="java-cell-state">{state === 'active' ? 'Comparing' : state}</span>}</div>}
      </li>
    })}
  </ul>
}

function ArrayEditor() {
  const [values, setValues] = useState<number[]>([...initialMarks])
  const [index, setIndex] = useState(2)
  const [input, setInput] = useState('100')
  const [action, setAction] = useState('')
  const value = readDecimalInt(input)
  const statistics = arrayStatistics(values)!
  function selectIndex(next: number) {
    setIndex(next)
    setInput(String(values[next]))
    setAction('')
  }
  return <Simulation title="Array editor" instruction="Choose an index and assign a Java int. The existing array keeps its length.">
    <ArrayCells name="marks" values={values} status={position => position === index ? 'active' : undefined} onSelect={selectIndex} />
    <form onSubmit={event => {
      event.preventDefault()
      if (value === null) return
      const next = assignArrayElement(values, index, value)
      if (next) {
        setValues(next)
        setAction(`marks[${index}] = ${value};`)
      }
    }}>
      <div className="arg-fields">
        <label>Selected index<select value={index} onChange={event => selectIndex(Number(event.target.value))}>
          {values.map((_, position) => <option key={position}>{position}</option>)}
        </select></label>
        <label>Integer value<input inputMode="numeric" maxLength={12} value={input} aria-invalid={value === null} onChange={event => setInput(event.target.value)} /></label>
      </div>
      {value === null && <p role="alert">Enter a signed 32-bit integer.</p>}
      <div className="sim-controls"><button className="button primary" type="submit" disabled={value === null}>Assign element</button>
        <Reset onClick={() => { setValues([...initialMarks]); setIndex(2); setInput('100'); setAction('') }} />
      </div>
    </form>
    <div className="sim-stage" role="status">
      <code>{`int[] marks = {${values.join(', ')}};`}</code>
      {action && <code>{action}</code>}
      <span>Length {values.length} · Sum {statistics.sum} · Minimum {statistics.minimum} · Maximum {statistics.maximum} · Average {statistics.average.toFixed(2)}</span>
      <p>The mathematical sum can exceed the Java int range.</p>
    </div>
  </Simulation>
}

function ArraySearch() {
  const [mode, setMode] = useState<SearchMode>('binary')
  const [input, setInput] = useState('90')
  const [stage, setStage] = useState(0)
  const target = readDecimalInt(input)
  const trace = useMemo(() => target === null ? [] : searchTrace(searchValues, target, mode), [target, mode])
  const current = trace[stage]
  return <Simulation title="Linear and binary search" instruction="Compare one search at a time on the same sorted int array.">
    <div className="arg-fields">
      <label>Search algorithm<select value={mode} onChange={event => { setMode(event.target.value as SearchMode); setStage(0) }}>
        <option value="linear">Linear search</option><option value="binary">Binary search</option>
      </select></label>
      <label>Target value<input inputMode="numeric" maxLength={12} value={input} aria-invalid={target === null} onChange={event => { setInput(event.target.value); setStage(0) }} /></label>
    </div>
    {target === null && <p role="alert">Enter a signed 32-bit integer target.</p>}
    <ArrayCells name="values" values={searchValues} status={index => {
      if (!current) return
      if (index === current.current) return 'active'
      if (index < current.low || index > current.high) return 'eliminated'
    }} />
    {current && <div className={`sim-stage ${current.outcome === 'found' ? 'pass' : ''}`} role="status">
      <strong>{current.message}</strong><span>Comparisons: {current.comparisons}</span>
      {mode === 'binary' && <code>low = {current.low}, high = {current.high}, mid = {current.current ?? '—'}</code>}
    </div>}
    <TraceControls stage={stage} last={Math.max(0, trace.length - 1)} onSelect={setStage} nextLabel="Next comparison" runAll
      onReset={() => { setInput('90'); setMode('binary'); setStage(0) }} />
  </Simulation>
}

function BubbleSort() {
  const [values, setValues] = useState<number[]>([...initialSort])
  const [input, setInput] = useState(initialSort.join(', '))
  const [error, setError] = useState('')
  const [stage, setStage] = useState(0)
  const trace = useMemo(() => bubbleSortTrace(values), [values])
  const current = trace[stage]
  const scale = Math.max(1, ...current.values.map(Math.abs))
  return <Simulation title="Bubble sort" instruction="Step through adjacent comparisons, swaps and the sorted suffix. A pass with no swaps ends the sort.">
    <form onSubmit={event => {
      event.preventDefault()
      const parsed = input.split(',').map(readDecimalInt)
      if (parsed.length > 10 || !parsed.every(value => value !== null)) {
        setError('Enter 1 to 10 comma-separated signed 32-bit integers.')
        return
      }
      setError('')
      setValues(parsed)
      setStage(0)
    }}>
      <div className="arg-fields"><label className="java-sort-input">Array values<input value={input} maxLength={140}
        aria-invalid={Boolean(error)} onChange={event => { setInput(event.target.value); setError('') }} /></label>
        <div><button className="button" type="submit">Load array</button></div>
      </div>
    </form>
    {error && <p role="alert">{error}</p>}
    <ol className="java-sort-bars" aria-label="Bubble sort bar chart">
      {current.values.map((value, index) => {
        const active = current.active.includes(index)
        const sorted = index >= current.sortedFrom
        const negative = value < 0
        const height = `${100 * Math.abs(value) / scale}%`
        return <li key={index} className={active ? 'active' : sorted ? 'sorted' : ''}>
          <div className="java-sort-bar" data-swap={current.operation==='swap' && active ? index===current.active[0]?'left':'right':undefined} aria-hidden="true">
            <div>{!negative && <span style={{ height }} />}</div><div>{negative && <span style={{ height }} />}</div>
          </div>
          <small>Index {index}</small><code>{value}</code>
          {active && <small>{current.operation === 'swap' ? 'Swapped' : 'Comparing'}</small>}
          {sorted && <small>Sorted</small>}
        </li>
      })}
    </ol>
    <div className="sim-stage" role="status"><strong>{current.message}</strong>
      <span>Pass {current.pass} · Comparisons {current.comparisons} · Swaps {current.swaps}</span>
    </div>
    <TraceControls stage={stage} last={trace.length - 1} onSelect={setStage} runAll onReset={() => {
      setValues([...initialSort]); setInput(initialSort.join(', ')); setStage(0); setError('')
    }} />
  </Simulation>
}

const matrixDefaults = [initialMatrixA, initialMatrixB].map(matrix => matrix.map(row => row.map(String)))

function MatrixAddition() {
  const [inputs, setInputs] = useState(matrixDefaults)
  const [selected, setSelected] = useState([0, 0])
  const [row, column] = selected
  const [left, right] = inputs.map(matrix => matrix.map(line => line.map(readDecimalInt)))
  const complete = [left, right].every(matrix => matrix.every(line => line.every(value => value !== null)))
  const result = complete ? addMatrices(left as number[][], right as number[][]) : null
  const context = (y: number, x: number) => y === row && x === column ? 'active' : y === row || x === column ? 'related' : ''
  return <Simulation title="Matrix addition" instruction="Choose or edit a cell to see the corresponding row, column and result in A + B.">
    <div className="java-matrices">
      {inputs.map((matrix, index) => {
        const name = index === 0 ? 'A' : 'B'
        return <fieldset className="sim-panel" key={name}><legend>Matrix {name}</legend>
          <div className="java-matrix-grid">
            {matrix.map((line, y) => line.map((value, x) => <input key={`${y}-${x}`}
              className={context(y, x)} value={value} inputMode="numeric" maxLength={12}
              aria-label={`Matrix ${name}, row ${y}, column ${x}`} aria-invalid={readDecimalInt(value) === null}
              onFocus={() => setSelected([y, x])} onChange={event => {
                setInputs(previous => previous.map((rows, matrixIndex) => matrixIndex !== index ? rows
                  : rows.map((cells, rowIndex) => rowIndex !== y ? cells : cells.map((cell, colIndex) => colIndex === x ? event.target.value : cell))))
              }} />))}
          </div>
        </fieldset>
      })}
      <fieldset className="sim-panel"><legend>Result A + B</legend>
        <div className="java-matrix-grid">{initialMatrixA.map((line, y) => line.map((_, x) => {
          const value = result?.[y][x]
          return <button type="button" className={context(y, x)} key={`${y}-${x}`}
            aria-label={`Result, row ${y}, column ${x}${value === undefined ? '' : `: ${value}`}`}
            aria-pressed={row === y && column === x} onClick={() => setSelected([y, x])}>{value ?? '—'}</button>
        }))}</div>
      </fieldset>
    </div>
    {result ? <div className="sim-stage" role="status"><code>
      {left[row][column]} + {right[row][column]} = {result[row][column]} · row {row}, column {column}
    </code><p>Each sum follows Java’s signed 32-bit int arithmetic.</p></div>
      : <p role="alert">Enter a signed 32-bit integer in each matrix cell.</p>}
    <div className="sim-controls"><Reset onClick={() => { setInputs(matrixDefaults); setSelected([0, 0]) }} /></div>
  </Simulation>
}

const methodParts = [
  { code: 'public', title: 'Access modifier', explanation: 'public permits access from other code that can access the declaring class.' },
  { code: 'static', title: 'Static modifier', explanation: 'static makes this a class method. An invocation does not supply a receiver object or a this reference.' },
  { code: 'int', title: 'Return type', explanation: 'The method produces an int value for the caller.' },
  { code: 'add', title: 'Method name', explanation: 'The caller uses this identifier. For this non-generic method, its signature is add(int, int).' },
  { code: '(int a, int b)', title: 'Formal parameters', explanation: 'A call such as add(3, 4) initializes a and b with the two argument values.' },
  { code: '{ return a + b; }', title: 'Method body', explanation: 'The body runs when the method is invoked. return sends the computed value to the caller.' },
]

function MethodAnatomy() {
  const [part, setPart] = useState(0)
  return <Simulation title="Method anatomy" instruction="Select part of the declaration to see its role.">
    <div className="stage-track">{methodParts.map((segment, index) => <button className={`button ${part === index ? 'selected' : ''}`}
      type="button" key={segment.title} aria-pressed={part === index} onClick={() => setPart(index)}><code>{segment.code}</code></button>)}</div>
    <div className="sim-stage" role="status"><strong>{methodParts[part].title}</strong><p>{methodParts[part].explanation}</p></div>
  </Simulation>
}

const callTrace = stackDemoTrace()

function CallStack() {
  const [stage, setStage] = useState(0)
  const current = callTrace[stage]
  return <Simulation title="JVM call stack" instruction="Step through StackDemo to follow Java’s left-to-right evaluation of square(3) + square(4).">
    <div className="sim-caption">Stage {stage + 1} of {callTrace.length}</div>
    <progress className="meter" max={callTrace.length} value={stage + 1} aria-label="Call stack stage" />
    <div className="sim-columns java-stack-layout">
      <pre className="line-walk" aria-label="StackDemo code">{stackSource.map((line, index) => <span key={index}
        className={index === current.line ? 'active' : undefined}>{line}{'\n'}</span>)}</pre>
      <div className="sim-panel violet"><strong>Stack frames, top to bottom</strong>
        {current.frames.map(frame => <div className="frame" key={frame.method}><strong>{frame.method}</strong>
          {frame.locals.map(value => <code key={value}>{value}</code>)}</div>)}
      </div>
    </div>
    <p role="status">{current.message}</p>
    <TraceControls stage={stage} last={callTrace.length - 1} onSelect={setStage} />
    <Console>{current.output ?? 'Waiting for println.'}</Console>
  </Simulation>
}

function OverloadResolution() {
  const [example, setExample] = useState(0)
  const { candidates, phase, selected, explanation } = overloadExamples[example]
  return <Simulation title="Overload resolution" instruction="Explore these fixed examples of Java’s compile-time overload selection.">
    <div className="arg-fields"><label>Call and available overloads<select value={example} onChange={event => setExample(Number(event.target.value))}>
      {overloadExamples.map((entry, index) => <option key={index} value={index}>
        {entry.call} with {entry.candidates.map(candidate => candidate.slice(4)).join(', ')}
      </option>)}</select></label></div>
    <div className="sim-columns java-stack-layout">
      <div className="sim-panel"><strong>Declared overloads</strong>{candidates.map(candidate => <code key={candidate}>{candidate}</code>)}</div>
      <div className="sim-panel violet" role="status"><strong>{phase}</strong><code>{selected ?? 'Compile-time error'}</code><p>{explanation}</p></div>
    </div>
  </Simulation>
}

function PassByValue() {
  const [mode, setMode] = useState<PassMode>('mutate')
  const [stage, setStage] = useState(0)
  const current = passByValueTrace(mode)[stage]
  const primitive = mode === 'primitive'
  return <Simulation title="Pass by value" instruction="Follow changes to the caller, the method parameter and the array objects.">
    <div className="arg-fields"><label>Operation<select value={mode} onChange={event => { setMode(event.target.value as PassMode); setStage(0) }}>
      <option value="mutate">Mutate a shared array</option><option value="reassign">Reassign the reference parameter</option>
      <option value="primitive">Change a primitive parameter (supplementary)</option>
    </select></label></div>
    <pre className="line-walk">{passPrograms[mode]}</pre>
    <div className={`sim-columns java-stack-layout ${primitive ? 'java-primitive' : ''}`}>
      <div className="sim-panel violet"><strong>Stack frames, top to bottom</strong>
        {current.parameter !== null && <div className="frame"><strong>change()</strong>{primitive
          ? <code>n = {current.parameter}</code> : <code>a <ArrowRight size={13} aria-label="refers to" /> Array {current.parameter}</code>}</div>}
        <div className="frame"><strong>main()</strong>{primitive
          ? <code>n = {current.caller}</code> : <code>arr <ArrowRight size={13} aria-label="refers to" /> Array A</code>}</div>
      </div>
      {!primitive && <div className="sim-panel">
        <strong>Heap objects</strong>
        <div className="frame"><strong>Array A</strong><code>[{current.arrayA!.join(', ')}]</code></div>
        {current.arrayB && <div className="frame"><strong>Array B</strong><code>[{current.arrayB.join(', ')}]</code>
          {current.parameter === null && <span>No live reference in these frames.</span>}</div>}
      </div>}
    </div>
    <div className="sim-stage" role="status"><strong>{current.message}</strong></div>
    <TraceControls stage={stage} last={3} onSelect={setStage} />
  </Simulation>
}

function Factorial() {
  const [input, setInput] = useState('4')
  const [stage, setStage] = useState(0)
  const argument = readDecimalInt(input)
  const steps = useMemo(() => argument === null ? null : factorialTrace(argument), [argument])
  const current = steps?.[stage]
  return <Simulation title="Recursive factorial" instruction="Follow the recursive calls down to the base case, then multiply returned values as the frames unwind.">
    <div className="arg-fields"><label>Factorial input<input inputMode="numeric" maxLength={3} value={input}
      aria-invalid={!steps} onChange={event => { setInput(event.target.value); setStage(0) }} /></label></div>
    {!steps && <p role="alert">Enter an integer from 0 to 20. Each result in this range fits a Java long.</p>}
    {current && <>
      <div className="sim-columns java-stack-layout">
        <div className="sim-panel violet"><strong>Stack frames, top to bottom</strong>{current.stack.length
          ? current.stack.map(n => <div className="frame" key={n}><code>factorial({n})</code></div>)
          : <span>All factorial frames have returned.</span>}</div>
        <div className="sim-panel" role="status"><strong>{current.message}</strong>
          <span>Step {stage + 1} of {steps.length}</span>
          {current.value !== null && <code>{current.phase === 'done' ? 'Final result' : 'Return value'} = {current.value.toString()}</code>}
        </div>
      </div>
    </>}
    <TraceControls stage={stage} last={steps ? steps.length - 1 : 0} onSelect={setStage} onReset={() => { setInput('4'); setStage(0) }} />
  </Simulation>
}

function StudentResultAnalyzer() {
  const [student, setStudent] = useState<string>(projectDefaults.student)
  const [marks, setMarks] = useState<string[]>([...projectDefaults.marks])
  const [submitted, setSubmitted] = useState(true)
  const analysis = submitted ? analyzeMarks(student, marks) : null
  const validation = analysis && !analysis.ok ? analysis.error : null
  return <Simulation title="Student Result Analyzer" instruction="Enter 1 to 10 marks. A student must score at least 40 in every subject to pass.">
    <form onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
      <div className="arg-fields"><label>Student name<input autoComplete="off" value={student} maxLength={120} onChange={event => { setStudent(event.target.value); setSubmitted(false) }} /></label></div>
      <fieldset className="java-project-fields"><legend>Subject marks ({marks.length} of {maximumSubjects})</legend>
        {marks.map((text, index) => <div className="java-project-field" key={index}>
          <label>Subject {index + 1}<input inputMode="numeric" maxLength={12} value={text} aria-invalid={validation?.invalidIndices.includes(index)}
            onChange={event => {
              setMarks(previous => previous.map((value, position) => index === position ? event.target.value : value))
              setSubmitted(false)
            }} /></label>
          <button className="icon-button" type="button" aria-label={`Remove subject ${index + 1}`}
            onClick={() => { setMarks(previous => previous.filter((_, position) => index !== position)); setSubmitted(false) }}><X size={17} /></button>
        </div>)}
      </fieldset>
      <div className="sim-controls">
        <button className="button" type="button" disabled={marks.length >= maximumSubjects} onClick={() => { setMarks(previous => [...previous, '']); setSubmitted(false) }}>
          <Plus size={15} /> Add subject
        </button>
        <button className="button primary" type="submit">Calculate result</button>
        <Reset onClick={() => { setStudent(projectDefaults.student); setMarks([...projectDefaults.marks]); setSubmitted(true) }} />
      </div>
    </form>
    {validation && <div className="sim-stage fail" role="alert">{validation.message}</div>}
    {analysis?.ok && <>
      <Console title="Generated report">{formatMarksReport(analysis.result)}</Console>
      <ul className="java-subject-bars" aria-label="Individual subject results">
        {analysis.result.marks.map((mark, index) => <li key={index} className={mark < passingMark ? 'failed' : ''}>
          <span>Subject {index + 1} · {mark}/100{mark < passingMark ? ' · Below pass mark' : ''}</span>
          <progress className="meter" max={100} value={mark} aria-label={`Subject ${index + 1} marks`} />
        </li>)}
      </ul>
    </>}
  </Simulation>
}

const simulations = {
  'array-editor': ArrayEditor,
  'array-search': ArraySearch,
  'bubble-sort': BubbleSort,
  'matrix-addition': MatrixAddition,
  'method-anatomy': MethodAnatomy,
  'call-stack': CallStack,
  'overload-resolution': OverloadResolution,
  'pass-by-value': PassByValue,
  factorial: Factorial,
  'student-result-analyzer': StudentResultAnalyzer,
}

export type AdvancedSimulationId = keyof typeof simulations

export function AdvancedSimulation({ id }: { id: AdvancedSimulationId }) {
  const View = simulations[id]
  return <View />
}

export default AdvancedSimulation
