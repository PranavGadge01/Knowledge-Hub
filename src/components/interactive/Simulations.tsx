import { StepPlayback } from '../content/StepPlayback'
import { useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Box, Cpu, Play, Plus, RotateCcw, Terminal, X } from 'lucide-react'
import DependencyInjection from './DependencyInjection'
import { compatibility, compilationStages, initialReachability, operandInstructions, operandTrace, parseInt32, reachability, releases, runArguments, stepIndex, type Release, type ReachAction } from './models'

function Sim({ title, instruction, children }: { title: string; instruction: string; children: ReactNode }) {
  return <div className="sim"><header><span className="tile-icon"><Terminal size={18} /></span><div><h4>{title}</h4><p>{instruction}</p></div></header>{children}</div>
}

function Console({ children }: { children: ReactNode }) {
  return <div className="console" aria-live="polite"><span><Terminal size={14} /> Simulated console</span><pre>{children}</pre></div>
}

function Steps({ value, last, onChange, next = 'Next' }: { value: number; last: number; onChange: (stage: number) => void; next?: string }) {
  return <div className="sim-controls">
    <StepPlayback step={value} last={last} onStep={onChange}/>
    <button className="button" type="button" disabled={value === 0} onClick={() => onChange(stepIndex(value, -1, last))}><ArrowLeft size={15} /> Previous</button>
    <button className="button primary" type="button" disabled={value === last} onClick={() => onChange(stepIndex(value, 1, last))}>{next} <ArrowRight size={15} /></button>
    <button className="button" type="button" onClick={() => onChange(0)}><RotateCcw size={15} /> Reset</button>
  </div>
}

function Arguments() {
  const [args, setArgs] = useState([{ id: 0, value: 'Java' }, { id: 1, value: 'Spring' }])
  const [nextId, setNextId] = useState(2)
  const [safe, setSafe] = useState(false)
  const [output, setOutput] = useState<string | null>(null)
  const values = args.map(arg => arg.value)
  return <Sim title="Command-line arguments" instruction="Add or remove positions in String[] args. An empty field is passed as an empty string.">
    <div className="arg-fields">{args.map((arg, index) => <div key={arg.id}>
      <label>Argument {index}<input value={arg.value} maxLength={200} onChange={event => setArgs(previous => previous.map(item => item.id === arg.id ? { ...item, value: event.target.value } : item))} /></label>
      <button className="icon-button" type="button" aria-label={`Remove argument ${index}`} onClick={() => setArgs(previous => previous.filter(item => item.id !== arg.id))}><X size={17} /></button>
    </div>)}</div>
    <button className="button" type="button" onClick={() => { setArgs([...args, { id: nextId, value: '' }]); setNextId(nextId + 1) }}><Plus size={16} /> Add argument</button>
    <div className="sim-stage"><span>Command preview · quoting is illustrative</span><code>{['java Home', ...values.map(value => JSON.stringify(value))].join(' ')}</code></div>
    <div className="args-array" aria-label="String array">{args.length ? args.map((arg, index) => <div key={arg.id}><small>args[{index}]</small><code>{JSON.stringify(arg.value)}</code></div>) : <code>String[] args = []</code>}</div>
    <label className="inline-check"><input type="checkbox" checked={safe} onChange={event => setSafe(event.target.checked)} /> Check args.length before reading indices 0 and 1 <small>Supplementary</small></label>
    <div className="sim-controls"><button type="button" className="button primary" onClick={() => setOutput(runArguments(values, safe))}><Play size={15} /> Simulate program</button>
      <button type="button" className="button" onClick={() => { setArgs([{ id: 0, value: 'Java' }, { id: 1, value: 'Spring' }]); setNextId(2); setSafe(false); setOutput(null) }}><RotateCcw size={15} /> Reset</button></div>
    <Console>{output ?? 'Program output will appear here.'}</Console>
  </Sim>
}

function Compilation() {
  const [stage, setStage] = useState(0)
  const current = compilationStages[stage]
  return <Sim title="Inside Java execution" instruction="Seven conceptual steps group the eight detailed stages in the notes.">
    <div className="sim-caption">Stage {stage + 1} of {compilationStages.length}</div>
    <progress className="meter" max={compilationStages.length} value={stage + 1} aria-label="Compilation stage" />
    <div className="stage-track" aria-label="Compilation pipeline">{compilationStages.map((entry, i) =>
      <button className={`button ${stage === i ? 'selected' : ''}`} key={entry.title} type="button" onClick={() => setStage(i)} aria-current={stage === i ? 'step' : undefined}>{i + 1}. {entry.title}</button>)}</div>
    <div className="sim-stage" aria-live="polite"><strong>{current.title}</strong><span>{current.file}</span><p>{current.description}</p><code>{current.code}</code></div>
    <Steps value={stage} last={compilationStages.length - 1} onChange={setStage} next="Next stage" />
    <Console>{stage === 6 ? 'Hello Java' : 'Waiting for the output stage.'}</Console>
  </Sim>
}

function Reachability() {
  const [state, setState] = useState(initialReachability)
  const act = (action: ReachAction) => setState(previous => reachability(previous, action))
  const reachable = state.s || state.t
  return <Sim title="Object reachability and JVM memory" instruction="This simplified model treats s and t as the only possible live references. Real garbage collection runs at the JVM’s discretion.">
    <div className="reachability-grid">
      <div className="sim-panel"><strong>Stack frame</strong><code>Student s · {state.s ? 'Reference A' : 'null'}</code><code>Student t · {state.t ? 'Reference A' : 'null'}</code></div>
      <svg className="reference-arrows" viewBox="0 0 42 80" aria-hidden="true">
        {state.s && <path d="M2 31H35M28 24L35 31L28 38" />}
        {state.t && <path d="M2 55H35M28 48L35 55L28 62" />}
      </svg>
      <div className="sim-panel violet"><strong>Heap</strong>{state.exists ? <><code><Box size={14} /> Student A</code><code>name = "Amit", rollNo = 1</code><span className={`pill ${reachable ? 'active' : ''}`}>{reachable ? 'Reachable' : 'Eligible for GC'}</span></> : <span>Object collected</span>}</div>
    </div>
    <div className="sim-controls">
      <button className="button" type="button" disabled={state.exists} onClick={() => act('create')}>Create object</button>
      <button className="button" type="button" disabled={!state.s || state.t} onClick={() => act('alias')}>Create alias t</button>
      <button className="button" type="button" disabled={!state.s} onClick={() => act('clear-s')}>Set s = null</button>
      <button className="button" type="button" disabled={!state.t} onClick={() => act('clear-t')}>Set t = null</button>
      <button className="button primary" type="button" onClick={() => act('collect')}>Simulate GC</button>
      <button className="button" type="button" onClick={() => act('reset')}><RotateCcw size={15} /> Reset</button>
    </div>
    <p role="status">{state.message}</p>
    <div className="sim-stage"><span>Equivalent Java statements and simulation trace</span><pre>{state.trace.join('\n')}</pre></div>
  </Sim>
}

const stackSteps = [
  { line: 5, text: 'main() starts. Its frame holds args. answer is pending.' },
  { line: 6, text: 'main() calls add(10, 20). A new frame holds a = 10 and b = 20.' },
  { line: 2, text: 'add computes result = 30 in its local frame.' },
  { line: 3, text: 'add returns 30 and its frame is removed.' },
  { line: 6, text: 'The caller stores the returned value in answer.' },
  { line: 7, text: 'main prints answer, producing 30.' },
]
const stackSource = [
  'public class Demo {', '    static int add(int a, int b) {', '        int result = a + b;', '        return result;',
  '    }', '    public static void main(String[] args) {', '        int answer = add(10, 20);',
  '        System.out.println(answer);', '    }', '}',
]

function StackFrame() {
  const [stage, setStage] = useState(0)
  return <Sim title="Method invocation stack" instruction="Step through the original add(10, 20) example. The active code line and JVM frames evolve together.">
    <div className="sim-columns">
      <pre className="line-walk">{stackSource.map((line, index) => <span key={index} className={index === stackSteps[stage].line ? 'active' : undefined}>{line}{'\n'}</span>)}</pre>
      <div className="sim-panel violet"><strong>JVM stack · top to bottom</strong>
        {stage > 0 && stage < 3 && <div className="frame"><strong>add()</strong><code>a = 10, b = 20</code>{stage === 2 && <code>result = 30</code>}</div>}
        <div className="frame"><strong>main()</strong><code>args</code><code>answer: {stage >= 4 ? '30' : 'pending'}</code></div>
      </div>
    </div>
    <p role="status">{stackSteps[stage].text}</p>
    <Steps value={stage} last={stackSteps.length - 1} onChange={setStage} />
    <Console>{stage === 5 ? '30' : 'Waiting for println.'}</Console>
  </Sim>
}

function Operand() {
  const [aInput, setA] = useState('10')
  const [bInput, setB] = useState('20')
  const [stage, setStage] = useState(0)
  const a = parseInt32(aInput), b = parseInt32(bInput)
  const invalid = a === null || b === null
  const trace = !invalid ? operandTrace(a, b) : []
  const current = trace[stage]
  return <Sim title="JVM operand stack" instruction="Edit the local variables, then step through actual JVM instructions. JVM int addition wraps to signed 32-bit.">
    <div className="arg-fields"><label>Local variable a · slot 0<input inputMode="numeric" value={aInput} onChange={event => { setA(event.target.value); setStage(0) }} aria-invalid={a === null} /></label>
      <label>Local variable b · slot 1<input inputMode="numeric" value={bInput} onChange={event => { setB(event.target.value); setStage(0) }} aria-invalid={b === null} /></label></div>
    {invalid && <p role="alert">Enter integers from −2,147,483,648 to 2,147,483,647.</p>}
    <div className="sim-columns">
      <div className="sim-panel"><strong>Instructions</strong>{operandInstructions.map((instruction, i) =>
        <code key={instruction} className={stage === i ? 'instruction-active' : undefined} aria-current={stage === i ? 'step' : undefined}>{i}: {instruction}</code>)}</div>
      <div className="sim-panel violet"><strong>Operand stack · top to bottom</strong>{current?.stack.length ?
        [...current.stack].reverse().map((item, index) => <code key={index}>{item}</code>) : <span>Empty</span>}
        {current?.result !== null && current?.result !== undefined && <strong>Return value: {current.result}</strong>}
      </div>
    </div>
    <div className="sim-controls"><button type="button" className="button" disabled={!stage} onClick={() => setStage(stage - 1)}><ArrowLeft size={15} /> Previous instruction</button>
      <button type="button" className="button primary" disabled={invalid || stage >= operandInstructions.length} onClick={() => setStage(stage + 1)}>Next instruction <ArrowRight size={15} /></button>
      <button type="button" className="button" onClick={() => { setStage(0); setA('10'); setB('20') }}><RotateCcw size={15} /> Reset</button></div>
    <div className="sim-stage" aria-live="polite"><strong>Execution trace</strong>{trace.slice(stage ? 1 : 0, stage + 1).map(step => <p key={step.message}>{step.message}</p>)}</div>
  </Sim>
}

function VersionCompatibility() {
  const [target, setTarget] = useState<Release>(21)
  const [runtime, setRuntime] = useState<Release>(17)
  const { classMajor, runtimeMajor, compatible } = compatibility(target, runtime)
  return <Sim title="Java version compatibility checker" instruction="Compare ordinary class-file versions. Library, preview feature, removed API, and native dependency compatibility require separate checks.">
    <div className="arg-fields">
      <label>Compiled for Java<select value={target} onChange={event => setTarget(Number(event.target.value) as Release)}>{releases.map(entry => <option key={entry.java} value={entry.java}>Java {entry.java}</option>)}</select></label>
      <label>Runtime Java version<select value={runtime} onChange={event => setRuntime(Number(event.target.value) as Release)}>{releases.map(entry => <option key={entry.java} value={entry.java}>Java {entry.java}</option>)}</select></label>
    </div>
    <div className="sim-columns">
      <div className="sim-panel"><strong><Box size={16} /> .class file</strong><span>Generated major version <b>{classMajor}</b></span></div>
      <div className="sim-panel"><strong><Cpu size={16} /> Java {runtime} JVM</strong><span>Supports ordinary class files through <b>{runtimeMajor}</b></span></div>
    </div>
    <div className={`sim-stage ${compatible ? 'pass' : 'fail'}`} aria-live="polite">
      <strong>{compatible ? 'Compatible ordinary class-file version' : 'UnsupportedClassVersionError'}</strong>
      {compatible ? <p>Major version {classMajor} is within the runtime limit of {runtimeMajor}.</p> : <><p>Compile for the older runtime with a JDK that supports the target release, using compatible source and dependencies.</p><code>javac --release {runtime} Home.java</code></>}
    </div>
  </Sim>
}

const simulators = {
  'dependency-injection': DependencyInjection, arguments: Arguments, compilation: Compilation,
  reachability: Reachability, 'stack-frame': StackFrame, operand: Operand, compatibility: VersionCompatibility,
}

export function Simulation({ id }: { id: keyof typeof simulators }) {
  const View = simulators[id]
  if (!View) throw new Error(`Unknown simulation: ${id}`)
  return <View />
}
