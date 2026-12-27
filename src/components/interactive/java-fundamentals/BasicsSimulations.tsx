import { StepPlayback } from '../../content/StepPlayback'
import { useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw, Terminal } from 'lucide-react'
import { parseInt32 } from '../models'
import {
  arithmeticResults, bitwiseResults, castIntToByte, declarationTokens, formatDecimal, gradeTrace, incrementTrace,
  initialStudentFields, logicalResult, loopTrace, nestedTraversal, scannerTrace, shiftResults, signedByte,
  studentFields, switchTrace, toggleByteBit, type ArithmeticMode, type IncrementMode, type ScannerMode,
} from './basics-model'
import { SimulationShell } from './SimulationShell'
import './basics-simulations.css'

function Choices<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (value: T) => void
}) {
  return <div className="sim-controls" role="group" aria-label={label}>
    {options.map(([key, text]) => <button type="button" key={key} className={`button ${value === key ? 'selected' : ''}`}
      aria-pressed={value === key} onClick={() => onChange(key)}>{text}</button>)}
  </div>
}

function Slider({ label, value, min, max, onChange }: {
  label: string; value: number; min: number; max: number; onChange: (value: number) => void
}) {
  return <label className="java-slider"><span>{label}</span><strong aria-hidden="true">{value}</strong>
    <input aria-label={label} type="range" min={min} max={max} value={value} onChange={event => onChange(Number(event.target.value))} />
    <small aria-hidden="true">{min}</small><small aria-hidden="true">{max}</small>
  </label>
}

function NumericInput({ label, value, onChange, invalid, decimal }: {
  label: string; value: string; onChange: (value: string) => void; invalid: boolean; decimal?: boolean
}) {
  return <label className="java-basic-field">{label}<input inputMode={decimal ? 'decimal' : 'numeric'} value={value}
    maxLength={decimal ? 32 : 12} aria-invalid={invalid} onChange={event => onChange(event.target.value)} /></label>
}

function StepControls({ step, last, setStep, reset, next = 'Next step', other }: {
  step: number; last: number; setStep: (value: number) => void; reset: () => void; next?: string; other?: ReactNode
}) {
  return <div className="sim-controls">
    <button className="button" type="button" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeft size={15} /> Previous step</button>
    <button className="button primary" type="button" disabled={step === last} onClick={() => setStep(step + 1)}>{next} <ArrowRight size={15} /></button>
    <StepPlayback step={step} last={last} onStep={setStep}/>
    {other}
    <button className="button" type="button" onClick={reset}><RotateCcw size={15} /> Reset</button>
  </div>
}

function Console({ children }: { children: ReactNode }) {
  return <div className="console" aria-live="polite"><span><Terminal size={14} /> Simulated console</span><pre>{children}</pre></div>
}

function Tokens() {
  const [selected, setSelected] = useState<number>(0)
  const token = declarationTokens[selected]
  return <SimulationShell title="Token explorer" instruction="Select a token from int marks = 85; to see how the compiler classifies it.">
    <div className="java-tokens" role="group" aria-label="Declaration tokens">
      {declarationTokens.map((entry, index) => <button key={entry.text} type="button" data-category={entry.category}
        aria-pressed={index === selected} onClick={() => setSelected(index)}><code>{entry.text}</code><span>{entry.category}</span></button>)}
    </div>
    <div className="sim-stage" role="status"><strong><code>{token.text}</code> · {token.category}</strong><p>{token.description}</p></div>
  </SimulationShell>
}

function InstanceStatic() {
  const [fields, setFields] = useState(initialStudentFields)
  const students = studentFields(fields)
  return <SimulationShell title="Instance vs static variables" instruction="Rename one student, then change the shared Student.college field.">
    <div className="java-basic-fields">
      <label className="java-basic-field">Shared field · Student.college<input value={fields.college} maxLength={48}
        onChange={event => setFields({ ...fields, college: event.target.value })} /></label>
      {students.map(({ rollNumber, name }, index) => <label className="java-basic-field" key={rollNumber}>{`s${index + 1}.name`}
        <input value={name} maxLength={48} onChange={event => setFields({ ...fields, students: fields.students.map(student =>
          student.rollNumber === rollNumber ? { ...student, name: event.target.value } : student) })} /></label>)}
    </div>
    <div className="sim-stage"><strong>Class-associated field</strong><code>Student.college = {JSON.stringify(fields.college)}</code></div>
    <div className="java-student-memory" aria-label="Logical object references">
      <strong>main() frame</strong><strong>Separate Student objects on the heap</strong>
      {students.map(({ rollNumber, name, college }, index) => <div className="java-student-link" key={rollNumber}>
        <div className="sim-panel"><code>s{index + 1}</code><span>Reference {index + 1}</span></div>
        <div className="sim-panel violet"><strong>Student object {index + 1}</strong><code>rollNumber = {rollNumber}</code>
          <code>name = {JSON.stringify(name)}</code><span>Shared college: {college}</span></div>
      </div>)}
    </div>
    <div className="sim-stage"><strong>Equivalent Java assignments</strong><pre>{[
      `Student.college = ${JSON.stringify(fields.college)};`,
      ...students.map(({ name }, index) => `s${index + 1}.name = ${JSON.stringify(name)};`),
    ].join('\n')}</pre></div>
    <button type="button" className="button" onClick={() => setFields(initialStudentFields)}><RotateCcw size={15} /> Reset</button>
  </SimulationShell>
}

function SignedByte() {
  const [value, setValue] = useState(5)
  const byte = signedByte(value)
  return <SimulationShell title="Signed byte representation" instruction="Slide between −128 and 127, or toggle a bit. Each 1 contributes its column’s weight.">
    <Slider label="Signed byte" value={value} min={-128} max={127} onChange={setValue} />
    <div className="sim-stage" role="status"><strong>Decimal {byte.value} · Hexadecimal <code>{byte.hex}</code></strong><code>{byte.binary}</code></div>
    <div className="java-byte-grid" role="group" aria-label="Bits and weights">
      {byte.bits.map((bit, index) => <div key={index}><button type="button" className="java-bit" aria-pressed={bit === 1}
        aria-label={`Bit ${7 - index}, weight ${byte.weights[index]}`} onClick={() => setValue(toggleByteBit(value, index))}>{bit}</button>
        <small>{byte.weights[index]}</small></div>)}
    </div>
    <div className="sim-stage"><span>Signed two’s-complement value</span>
      <code>{byte.terms.filter(term => term !== 0).join(' + ') || '0'} = {value}</code>
      <p>The most significant bit has weight −128. The remaining weights are positive.</p>
    </div>
  </SimulationShell>
}

function Casting() {
  const [input, setInput] = useState('130')
  const value = parseInt32(input)
  const cast = value === null ? null : castIntToByte(value)
  return <SimulationShell title="Type-casting simulator" instruction="Cast a 32-bit Java int to byte and inspect the retained bits.">
    <NumericInput label="Original int" value={input} onChange={setInput} invalid={value === null} />
    {cast ? <>
      <div className="sim-stage java-cast" role="status"><strong>Original int · {cast.original}</strong>
        <div className="java-bit-groups" aria-label="Original 32-bit representation">
          {cast.originalBinary.match(/.{8}/g)?.map((group, index) => <code className={index === 3 ? 'retained' : undefined} key={index}>{group}</code>)}
        </div>
        <span>Retained low eight bits</span><code>{cast.retainedBinary}</code>
        <strong>Resulting signed byte · {cast.result}</strong>
      </div>
      {cast.informationLost && <p className="sim-stage fail">Information is lost. {cast.original} is outside the signed byte range of −128 to 127.</p>}
      <pre className="line-walk">{`int number = ${cast.original};\nbyte result = (byte) number;`}</pre>
    </> : <p role="status">Enter a whole number from −2,147,483,648 to 2,147,483,647.</p>}
  </SimulationShell>
}

function parseDecimal(input: string) {
  const text = input.trim()
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text) ? Number(text) : null
}

function decimalText(value: number) {
  return Object.is(value, -0) ? '-0.0' : String(value)
}

const arithmeticModes = [['int', 'Integer arithmetic'], ['double', 'Double arithmetic']] as const
const operations = [['add', '+'], ['subtract', '−'], ['multiply', '×'], ['divide', '÷'], ['remainder', '%']] as const

function Arithmetic() {
  const [aInput, setA] = useState('10')
  const [bInput, setB] = useState('3')
  const [mode, setMode] = useState<ArithmeticMode>('int')
  const parse = mode === 'int' ? parseInt32 : parseDecimal
  const a = parse(aInput), b = parse(bInput)
  const results = a === null || b === null ? null : arithmeticResults(mode, a, b)
  return <SimulationShell title="Arithmetic calculator" instruction="Compare Java integer and double operations. Try 10 ÷ 3, −10 % 3, or a zero divisor.">
    <Choices label="Arithmetic mode" value={mode} options={arithmeticModes} onChange={setMode} />
    <div className="java-basic-fields">
      <NumericInput label="Operand a" value={aInput} onChange={setA} invalid={a === null} decimal={mode === 'double'} />
      <NumericInput label="Operand b" value={bInput} onChange={setB} invalid={b === null} decimal={mode === 'double'} />
    </div>
    {results && a !== null && b !== null ? <dl className="java-result-list" aria-label="Arithmetic results" aria-live="polite">
      {operations.map(([operation, symbol]) => <div key={operation}><dt><code>{decimalText(a)} {symbol} {decimalText(b)}</code></dt>
        <dd>{results[operation] === null ? 'ArithmeticException: / by zero' : decimalText(results[operation])}</dd></div>)}
    </dl> : <p role="status">{mode === 'int' ? 'Enter two signed 32-bit whole numbers.' : 'Enter two decimal numbers, optionally in scientific notation.'}</p>}
    <p>{mode === 'int' ? 'Integer division truncates toward zero, and int arithmetic wraps at 32 bits.' : 'Floating-point division by zero can produce signed infinity or NaN.'}</p>
  </SimulationShell>
}

const incrementModes = [['postfix', 'Postfix x++'], ['prefix', 'Prefix ++x']] as const
function Increment() {
  const [input, setInput] = useState('5')
  const [mode, setMode] = useState<IncrementMode>('postfix')
  const [step, setStep] = useState(0)
  const initial = parseInt32(input)
  const trace = initial === null ? null : incrementTrace(initial, mode)
  const current = trace?.[step]
  const expression = mode === 'postfix' ? 'x++' : '++x'
  return <SimulationShell title="Prefix and postfix increment" instruction="Step through the expression to track when x changes and what value is assigned to y.">
    <Choices label="Increment mode" value={mode} options={incrementModes} onChange={value => { setMode(value); setStep(0) }} />
    <NumericInput label="Initial x" value={input} onChange={value => { setInput(value); setStep(0) }} invalid={initial === null} />
    {current && trace && <><pre className="line-walk">{`int x = ${initial};\nint y = ${expression};`}</pre>
      <dl className="java-result-list" aria-label="Increment trace" aria-live="polite">
        <div><dt>Current x</dt><dd>{current.x}</dd></div>
        <div><dt>Expression value</dt><dd>{current.result ?? 'Pending'}</dd></div>
        <div><dt>Assigned y</dt><dd>{current.y ?? 'Pending'}</dd></div>
      </dl>
      <p role="status">Step {step + 1} of {trace.length}. {current.message}</p>
    </>}
    {initial === null && <p role="status">Enter a signed 32-bit whole number.</p>}
    <StepControls step={step} last={(trace?.length ?? 1) - 1} setStep={setStep} reset={() => { setStep(0); setInput('5'); setMode('postfix') }} />
  </SimulationShell>
}

const bitwiseModes = [['and', 'AND &'], ['or', 'OR |'], ['xor', 'XOR ^']] as const
type BitwiseMode = typeof bitwiseModes[number][0]

function Bitwise() {
  const [a, setA] = useState(5)
  const [b, setB] = useState(3)
  const [mode, setMode] = useState<BitwiseMode>('and')
  const result = bitwiseResults(a, b)
  const rows = [['A', result.aBits, a], ['B', result.bBits, b], ['Result', result[mode].bits, result[mode].value]] as const
  return <SimulationShell title="Bitwise operations visualizer" instruction="Select an operator and compare the same bit position across the operands and the result.">
    <div className="java-basic-fields"><Slider label="A" value={a} min={0} max={15} onChange={setA} /><Slider label="B" value={b} min={0} max={15} onChange={setB} /></div>
    <Choices label="Bitwise operator" value={mode} options={bitwiseModes} onChange={setMode} />
    <div aria-live="polite" aria-label="Bitwise result">
      {rows.map(([label, bits, value]) => <div className="java-bit-row" key={label}><strong>{label}</strong>
        {Array.from(bits, (bit, index) => <code key={index} className={bit === '1' && result[mode].bits[index] === '1' ? 'contributing' : ''}>{bit}</code>)}
        <span>{value}</span></div>)}
    </div>
    <p>Only the four low bits are displayed. Java performs these operations on 32-bit int values.</p>
  </SimulationShell>
}

const logicModes = [['&&', 'AND &&'], ['||', 'OR ||'], ['!', 'NOT !']] as const
type LogicalMode = typeof logicModes[number][0]
const combinations = [[false, false], [false, true], [true, false], [true, true]] as const

function Logic() {
  const [mode, setMode] = useState<LogicalMode>('&&')
  const [left, setLeft] = useState(false)
  const [right, setRight] = useState(true)
  const result = logicalResult(mode, left, right)
  const unary = mode === '!'
  const rows = unary ? [combinations[0], combinations[2]] : combinations
  return <SimulationShell title="Logical operators and short-circuit evaluation" instruction="Supplementary experiment. Toggle the operands and compare the evaluated row with the full truth table.">
    <Choices label="Logical operator" value={mode} options={logicModes} onChange={setMode} />
    <label className="inline-check"><input type="checkbox" checked={left} onChange={event => setLeft(event.target.checked)} /> Left operand is true</label>
    {!unary && <label className="inline-check"><input type="checkbox" checked={right} onChange={event => setRight(event.target.checked)} /> Right operand is true</label>}
    <div className="sim-stage" role="status"><strong>{unary ? `!${left}` : `${left} ${mode} ${right}`} → {String(result.value)}</strong>
      {!unary && <p>{result.rightEvaluated ? 'The right operand is evaluated.' : 'The left operand determines the result. Java skips the right operand.'}</p>}</div>
    <div className="table-scroll"><table className="java-truth-table"><caption>Truth table for {mode}</caption>
      <thead><tr><th scope="col">Left</th>{!unary && <th scope="col">Right</th>}<th scope="col">Result</th>{!unary && <th scope="col">Right operand</th>}</tr></thead>
      <tbody>{rows.map(([a, b]) => {
        const row = logicalResult(mode, a, b)
        const active = left === a && (unary || right === b)
        return <tr key={`${a}-${b}`} className={active ? 'active' : undefined}><td>{String(a)}{active && <span className="sr-only">, active row</span>}</td>
          {!unary && <td>{String(b)}</td>}<td>{String(row.value)}</td>{!unary && <td>{row.rightEvaluated ? 'Evaluated' : 'Skipped'}</td>}</tr>
      })}</tbody></table></div>
  </SimulationShell>
}

function Shift() {
  const [valueInput, setValue] = useState('5')
  const [distanceInput, setDistance] = useState('1')
  const value = parseInt32(valueInput), distance = parseInt32(distanceInput)
  const result = value === null || distance === null ? null : shiftResults(value, distance)
  return <SimulationShell title="Java int shift operators" instruction="Supplementary experiment. Compare left shift, sign extension and zero filling on the same int.">
    <div className="java-basic-fields">
      <NumericInput label="Value to shift" value={valueInput} onChange={setValue} invalid={value === null} />
      <NumericInput label="Shift distance" value={distanceInput} onChange={setDistance} invalid={distance === null} />
    </div>
    {result ? <div className="sim-stage" role="status"><strong>Effective distance · {result.distance} &amp; 31 = {result.effectiveDistance}</strong>
      <code className="java-binary-output">{result.bits.match(/.{8}/g)?.join(' ')}</code>
      <dl className="java-result-list">
        {([['<<', result.left], ['>>', result.signedRight], ['>>>', result.unsignedRight]] as const).map(([operator, shifted]) =>
          <div key={operator}><dt><code>{value} {operator} {distance}</code></dt>
            <dd>{shifted}<code className="java-binary-output">{(shifted >>> 0).toString(2).padStart(32, '0').match(/.{8}/g)?.join(' ')}</code></dd></div>)}
      </dl></div> : <p role="status">Enter two signed 32-bit whole numbers.</p>}
  </SimulationShell>
}

function FormattedOutput() {
  const [input, setInput] = useState('123.45678')
  const [precision, setPrecision] = useState(2)
  const value = parseDecimal(input)
  const formatted = value === null ? null : formatDecimal(value, precision)
  return <SimulationShell title="Formatted-output playground" instruction="Compare the same value at different displayed precisions.">
    <div className="java-basic-fields">
      <NumericInput label="Number" value={input} onChange={setInput} invalid={value === null} decimal />
      <Slider label="Decimal places" value={precision} min={0} max={8} onChange={setPrecision} />
    </div>
    {formatted ? <><pre className="line-walk">{`System.out.printf("${formatted.format}", value);`}</pre><Console>{formatted.output}</Console></> :
      <p role="status">Enter a decimal number.</p>}
    <p>This browser preview uses a decimal point. Java Formatter can behave differently at some halfway-rounding values and with different locales.</p>
  </SimulationShell>
}

const scannerModes = [['problem', 'Show the problem'], ['consume-newline', 'Discard the rest of the line'], ['read-lines', 'Read and parse full lines']] as const
const defaultScannerInput = '21\nAmit Sharma\n'

function visibleScannerTokens(input: string) {
  return input.match(/\r\n|[\n\r\u0085\u2028\u2029]|[^\n\r\u0085\u2028\u2029]+/g) ?? []
}

function ScannerTokens({ input }: { input: string }) {
  return visibleScannerTokens(input).map((token, index) => /^[\n\r\u0085\u2028\u2029]/.test(token)
    ? <span key={index} className="java-newline"><span aria-hidden="true">↵</span><span className="sr-only">Newline</span></span>
    : <span key={index}>{token}</span>)
}

function Scanner() {
  const [input, setInput] = useState(defaultScannerInput)
  const [mode, setMode] = useState<ScannerMode>('problem')
  const [step, setStep] = useState(0)
  const trace = scannerTrace(input, mode)
  const current = trace[step]
  return <SimulationShell title="Scanner newline problem" instruction="Step through the source input, or edit it to see which text each call consumes. This educational model covers line handling with plain decimal int tokens.">
    <Choices label="Scanner approach" value={mode} options={scannerModes} onChange={value => { setMode(value); setStep(0) }} />
    <label className="java-basic-field">Scanner input<textarea rows={3} maxLength={120} value={input}
      spellCheck={false} onChange={event => { setInput(event.target.value); setStep(0) }} /></label>
    <div className="sim-stage" aria-live="polite">
      <strong>{current.operation}</strong>
      <div className="java-input-stream" aria-label={`Cursor at character position ${current.cursor}`}>
        <div className="consumed"><ScannerTokens input={input.slice(0, current.cursor)} /></div>
        <i aria-hidden="true" />
        <div><ScannerTokens input={current.remaining} /></div>
      </div>
      <dl className="java-result-list">
        <div><dt>Cursor offset</dt><dd>{current.cursor}</dd></div>
        <div><dt>Consumed this step</dt><dd><code>{JSON.stringify(current.consumed)}</code></dd></div>
        <div><dt>Available input</dt><dd><code>{JSON.stringify(current.remaining)}</code></dd></div>
        <div><dt>Returned value</dt><dd>{current.error || (current.value === null ? 'Pending' : JSON.stringify(current.value))}</dd></div>
      </dl>
      {current.value === '' && <p>The cursor was on the line separator. nextLine() consumes it and returns the empty remainder of that line.</p>}
    </div>
    <StepControls step={step} last={trace.length - 1} setStep={setStep} reset={() => { setInput(defaultScannerInput); setMode('problem'); setStep(0) }} />
  </SimulationShell>
}

function Grade() {
  const [marks, setMarks] = useState(87)
  const { grade, conditions } = gradeTrace(marks)
  return <SimulationShell title="Grade calculator" instruction="Move the marks slider to watch Java evaluate the if-else-if ladder in order.">
    <Slider label="Student marks" value={marks} min={0} max={100} onChange={setMarks} />
    <div className="sim-stage" role="status"><strong>Grade · {grade}</strong></div>
    <dl className="java-result-list" aria-label="Grade conditions">
      {conditions.map(({ threshold, grade: candidate, result }, index) => <div key={candidate} className={result === true ? 'active' : ''}>
        <dt><code>{threshold === null ? 'else' : `${index === 0 ? 'if' : 'else if'} (marks >= ${threshold})`}</code></dt>
        <dd>{result === null ? 'Skipped' : result ? `Matched → ${candidate}` : 'False'}</dd>
      </div>)}
    </dl>
  </SimulationShell>
}

function Switch() {
  const [value, setValue] = useState(1)
  const [breaks, setBreaks] = useState(false)
  const { matched, cases, output } = switchTrace(value, breaks)
  return <SimulationShell title="Switch fall-through simulator" instruction="Select a value and add breaks to see how a traditional colon-style switch executes. Case 3 always ends with a break.">
    <label className="java-basic-field">Switch value<select value={value} onChange={event => setValue(Number(event.target.value))}>
      {[1, 2, 3, 4].map(item => <option key={item} value={item}>{item}</option>)}
    </select></label>
    <label className="inline-check"><input type="checkbox" checked={breaks} onChange={event => setBreaks(event.target.checked)} /> Add break after every case</label>
    <dl className="java-result-list" aria-label={`Matching group: ${matched === 'default' ? matched : `case ${matched}`}`}>
      {cases.map(entry => <div key={entry.label} className={entry.status === 'skipped' ? undefined : 'active'}>
        <dt><code>{entry.label === 'default' ? 'default' : `case ${entry.label}`}: print "{entry.text}"</code></dt>
        <dd>{entry.status === 'matched' ? 'Matched · executes' : entry.status === 'fall-through' ? 'Fall-through · executes' : 'Skipped'}</dd>
      </div>)}
    </dl>
    <Console>{output.join('\n')}</Console>
  </SimulationShell>
}

const loopPhases = [['initialize', 'Initialize i'], ['condition', 'Test condition'], ['body', 'Print i'], ['update', 'Update i'], ['exit', 'Exit']] as const

function Loop() {
  const [limit, setLimit] = useState(5)
  const [step, setStep] = useState(0)
  const stages = loopTrace(limit)
  const current = stages[step]
  const last = stages.length - 1
  const phase = loopPhases.find((entry) => entry[0] === current.phase)?.[1]
  const condition = current.condition ?? current.i <= limit
  function executeIteration() {
    const update = stages.findIndex((stage, index) => index > step && stage.phase === 'update')
    setStep(update === -1 ? last : update)
  }
  return <SimulationShell title="Loop execution simulator" instruction="Run a whole iteration or follow initialization, condition, body and update individually.">
    <Slider label="Loop upper limit" value={limit} min={0} max={20} onChange={value => { setLimit(value); setStep(0) }} />
    <pre className="line-walk" aria-label="Active Java loop line"><span className={current.phase === 'body' || current.phase === 'exit' ? '' : 'active'}>{`for (int i = 1; i <= ${limit}; i++) {\n`}</span>
      <span className={current.phase === 'body' ? 'active' : ''}>{'    System.out.println(i);\n'}</span>{'}'}</pre>
    <ol className="java-loop-track" aria-label="Loop flowchart">{loopPhases.map(([key, label]) => <li key={key} aria-current={current.phase === key ? 'step' : undefined}>{label}</li>)}</ol>
    <p>The true branch prints and updates before returning to the condition. The false branch exits.</p>
    <div className="sim-stage" aria-live="polite"><strong>{phase}</strong>
      <dl className="java-result-list"><div><dt>Current i</dt><dd>{current.i}</dd></div>
        <div><dt>Condition</dt><dd>{String(condition)}</dd></div><div><dt>Completed iterations</dt><dd>{current.completed}</dd></div></dl>
    </div>
    <StepControls step={step} last={last} setStep={setStep} reset={() => setStep(0)} next="Next instruction"
      other={<><button className="button" type="button" disabled={step === last} onClick={executeIteration}>Execute iteration</button>
        <button className="button" type="button" disabled={step === last} onClick={() => setStep(last)}>Run all</button></>} />
    <Console>{current.output.length ? current.output.join('\n') : 'No output yet'}</Console>
  </SimulationShell>
}

function NestedLoop() {
  const [rows, setRows] = useState(3)
  const [columns, setColumns] = useState(4)
  const [count, setCount] = useState(0)
  const cells = nestedTraversal(rows, columns)
  const current = cells[Math.max(0, count - 1)]
  return <SimulationShell title="Nested-loop traversal" instruction="Visit the grid in row-major order. The inner loop visits every column before the outer loop advances to the next row.">
    <div className="java-basic-fields">
      <Slider label="Outer iterations" value={rows} min={1} max={6} onChange={value => { setRows(value); setCount(0) }} />
      <Slider label="Inner iterations" value={columns} min={1} max={6} onChange={value => { setColumns(value); setCount(0) }} />
    </div>
    <div className="java-loop-scroll" tabIndex={0} aria-label="Coordinate grid"><ol className="java-coordinate-grid" style={{ '--columns': columns } as CSSProperties}>
      {cells.map(({ row, column }, index) => <li key={`${row},${column}`} data-visited={index < count}
        aria-current={current.row === row && current.column === column ? 'step' : undefined}><code>{row},{column}</code>
        <span aria-hidden="true">{index < count ? '✓' : ''}</span><span className="sr-only">{index < count ? ' visited' : ' unvisited'}</span>
      </li>)}
    </ol></div>
    <div className="sim-stage" role="status"><strong>{count} of {cells.length} cells visited</strong><span>{count ? 'Current' : 'First'} row {current.row}, column {current.column}</span></div>
    <StepControls step={count} last={cells.length} setStep={setCount} next="Next cell" reset={() => setCount(0)}
      other={<button className="button" type="button" disabled={count === cells.length} onClick={() => setCount(cells.length)}>Run all</button>} />
  </SimulationShell>
}

const simulations: Record<string, () => ReactNode> = {
  tokens: Tokens, 'instance-static': InstanceStatic, 'signed-byte': SignedByte, casting: Casting,
  arithmetic: Arithmetic, increment: Increment, bitwise: Bitwise, logic: Logic, shift: Shift,
  format: FormattedOutput, scanner: Scanner, grade: Grade, switch: Switch, loop: Loop, 'nested-loop': NestedLoop,
}

export default function BasicSimulation({ id }: { id: string }) {
  const View = simulations[id]
  if (!View) throw new Error(`Unknown Java fundamentals simulation: ${id}`)
  return <div className="java-basics"><View /></div>
}
