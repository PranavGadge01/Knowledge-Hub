import { FrameStack } from './FrameStack'
import { useState } from 'react'
import { SimulationShell } from '../java-fundamentals/SimulationShell'
import { parseInt32 } from '../models'
import { ObjectGraph } from '../java-oop/late/Graph'
import { Action, CapacityBar, Choices, Input, JavaSample, Metrics, ResetButton, Select, SimConsole, Slider, Slots, StepControls } from './Controls'
import {
  blockMiB, budget, bytecodeFrames, capacity, configAction, configStart, heapAfterSweep, heapObjects,
  labStart, largestFreeRun, memoryLab, reachEdges, markPaths, retainedEntries, youngCollection, youngStart,
} from './memory-model'

const stackMethods = ['main() · args', 'methodA() · a = 10', 'methodB() · b = 20', 'methodC() · c = 30']
const stackDepths = [1, 2, 3, 4, 4, 3, 2, 0]
const stackActions = ['Enter main', 'Call methodA', 'Call methodB', 'Call methodC', 'Print c', 'Return to methodB', 'Return to methodA', 'Return through main']

function StackLab() {
  const [step, setStep] = useState(0)
  const frames = stackMethods.slice(0, stackDepths[step]).reverse()
  return <SimulationShell title="JVM stack simulator" instruction="Follow the logical application frames. Library and runtime infrastructure frames are omitted.">
    <p aria-live="polite">Step {step + 1} of 8 · {stackActions[step]}</p>
    <FrameStack frames={[...frames].reverse()}/>
    <ol className="java-core-frames" aria-label="Frames from top to bottom">
      {frames.map((frame,i) => <li key={frame} className={i === 0 ? 'java-core-active' : undefined}>{frame}</li>)}
    </ol>
    <SimConsole>{step >= 4 ? '30' : 'No output yet'}</SimConsole>
    <StepControls step={step} last={7} onStep={setStep} />
  </SimulationShell>
}

function Bytecode() {
  const [step,setStep] = useState(0)
  const [a,setA] = useState('10')
  const [b,setB] = useState('20')
  const left = parseInt32(a)
  const right = parseInt32(b)
  const trace = left === null || right === null ? null : bytecodeFrames(left,right)[step]
  function reset() { setA('10'); setB('20'); setStep(0) }
  return <SimulationShell title="Bytecode execution lab" instruction="Execute FrameDemo.add one JVM instruction at a time. The top operand appears on the right.">
    <div className="java-oop-fields">
      <Input label="Argument a" value={a} maxLength={11} onChange={value => { setA(value); setStep(0) }} />
      <Input label="Argument b" value={b} maxLength={11} onChange={value => { setB(value); setStep(0) }} />
    </div>
    {trace ? <>
      <p aria-live="polite">Step {step} of 6 · {trace.instruction}</p>
      <Metrics rows={[
        ['Local slot 0', left],['Local slot 1',right],['Local slot 2',trace.sum ?? 'Unassigned'],
        ['Operand stack',trace.stack.join(' → ') || 'Empty'],['Return value',trace.result ?? 'Pending'],
      ]} />
      <StepControls step={step} last={6} onStep={setStep} />
    </> : <p role="status">Enter two signed 32-bit integers.</p>}
    <Action onClick={reset}>Restore default arguments</Action>
  </SimulationShell>
}

const placements = {
  'Local reference': ['Student s = new Student();', ['Method frame','Heap object'], 'The local variable holds a reference. The Student instance is a heap object in the JVM model.'],
  'Local primitive': ['int number = 50;', ['Method frame'], 'The value belongs to the frame’s local variables. Optimized code may keep it in a register or eliminate it.'],
  'Instance primitive': ['class Student { int rollNumber; }', ['Heap object'], 'The variable is part of the Student instance.'],
  'Instance reference': ['class Student { String name = "Amit"; }', ['Heap object'], 'The reference field is in Student and the String is a separate heap object.'],
  'Static primitive': ['static int count = 2;', ['Class mirror'], 'In HotSpot the class mirror contains static values. Java specifies class association without prescribing physical layout.'],
  'Static reference': ['static String college = "SPIT";', ['Class mirror','Heap object'], 'The class mirror holds a reference, and the String is a heap object.'],
  'Runtime class metadata': ['Class<?> type = Student.class;', ['Metaspace','Class mirror'], 'HotSpot stores class metadata in Metaspace. The Java-level Class mirror lives on the heap.'],
  'JIT-compiled method': ['int square(int x) { return x * x; }', ['Code Cache'], 'If compiled by the HotSpot JIT, the resulting machine code can reside in the Code Cache.'],
} as const
type Placement = keyof typeof placements
function PlacementLab() {
  const [option,setOption] = useState<Placement>('Local reference')
  const [snippet,regions,reason] = placements[option]
  return <SimulationShell title="Memory placement explorer" instruction="Compare logical JVM storage with illustrative HotSpot implementation areas.">
    <Select label="Declaration or runtime structure" options={Object.keys(placements) as Placement[]} value={option} onChange={setOption} />
    <JavaSample>{snippet}</JavaSample>
    <Slots values={['Method frame','Heap object','Class mirror','Metaspace','Code Cache']} active={regions} />
    <p role="status">{regions.join(' and ')}. {reason}</p>
  </SimulationShell>
}

function ClassLoading() {
  const [state,setState] = useState(configStart)
  return <SimulationShell title="Class initialization experiment" instruction="Read a constant, request loading without initialization, or actively use Config.">
    <Metrics rows={[['Class explicitly loaded or used',state.loaded ? 'Observed' : 'Not yet observed'],['Class initialized',state.initialized ? 'Yes' : 'No']]} />
    <div className="sim-controls">
      <Action onClick={() => setState(s => configAction(s,'constant'))}>Read compile-time constant</Action>
      <Action onClick={() => setState(s => configAction(s,'load'))}>Load without initialization</Action>
      <Action onClick={() => setState(s => configAction(s,'field'))}>Read nonconstant static field</Action>
      <ResetButton onClick={() => setState(configStart)} />
    </div>
    <SimConsole>{state.output.join('\n') || 'No operations yet'}</SimConsole>
    <p className="sim-caption">Constant access does not trigger initialization. This lab tracks observed actions and leaves implementation-specific loading timing unspecified.</p>
  </SimulationShell>
}

const reachObjects = ['A','B','C']
const allEdges = [0,1,2,3]
function Reachability() {
  const [enabled,setEnabled] = useState(allEdges)
  const [reclaimed,setReclaimed] = useState<string[]>([])
  const edges = reachEdges.filter((_,i) => enabled.includes(i))
  const live = markPaths(edges,reclaimed)
  const trace = [...live.values()].map(path=>path.join(' → ')).join(' · ')
  const eligible = reachObjects.filter(id => !live.has(id) && !reclaimed.includes(id))
  return <SimulationShell title="GC reachability lab" instruction="Remove reference paths, then run collection to reclaim eligible objects.">
    <fieldset><legend>Live references</legend><div className="java-core-checks">
      {reachEdges.map(([from,to],i) => <label key={i}>
        <input type="checkbox" checked={enabled.includes(i)} disabled={reclaimed.includes(from) || reclaimed.includes(to)}
          onChange={event => setEnabled(previous => event.target.checked ? [...previous,i] : previous.filter(item => item !== i))} />
        {from === 'root' ? 'GC root' : from} → {to}
      </label>)}
    </div></fieldset>
    <ObjectGraph description="GC root and objects A, B and C with currently enabled reference edges."
      rows={[[{id:'root',title:'GC roots',kind:'reference'}],
        reachObjects.map(id => ({ id, title:id, details:[reclaimed.includes(id) ? 'Reclaimed' : live.has(id) ? 'Reachable' : 'Eligible'], kind:live.has(id) ? 'object' : 'inactive' }))]}
      edges={edges.filter(([a,b]) => !reclaimed.includes(a) && !reclaimed.includes(b)).map(([from,to]) => {
        const path = live.get(to)
        return {from,to,markDepth:path?.at(-2)===from ? path.length-2 : undefined}
      })} markKey={trace} />
    <div className="gc-paths" aria-live="polite">
      <b>Mark paths</b><span>{trace || 'No objects reachable from the root.'}</span>
      {eligible.length>0 && <span>{eligible.join(', ')} · eligible, still in memory</span>}
    </div>
    <Metrics rows={[[ 'Reachable', live.size ],['Eligible',eligible.length],['Reclaimed',reclaimed.length]]} />
    <div className="sim-controls">
      <Action disabled={!eligible.length} onClick={() => {
        setReclaimed(previous => [...previous,...eligible])
        setEnabled(previous => previous.filter(i=>!reachEdges[i].some(node=>eligible.includes(node))))
      }}>Run simulated garbage collection</Action>
      <ResetButton onClick={() => { setEnabled(allEdges);setReclaimed([]) }} />
    </div>
  </SimulationShell>
}

const algorithms = ['Mark-sweep','Mark-compact','Copying'] as const
function Algorithms() {
  const [algorithm,setAlgorithm] = useState<typeof algorithms[number]>('Mark-sweep')
  const [step,setStep] = useState(0)
  const [live,setLive] = useState<string[]>(['A','C','D','G'])
  const compact = heapObjects.filter(item => live.includes(item))
  const sweep = heapAfterSweep(live)
  const packed = [...compact, ...Array<string>(8-compact.length).fill('')]
  const final = algorithm === 'Mark-sweep' ? sweep : packed
  const slots = step===2 ? final : heapObjects
  return <SimulationShell title="Garbage collection algorithm lab" instruction="Mark the live objects, then compare which slots a collector frees or moves.">
    <Select label="Algorithm" options={algorithms} value={algorithm} onChange={value => { setAlgorithm(value);setStep(0) }} />
    <fieldset><legend>Reachable objects</legend><div className="java-core-checks">{heapObjects.map(value =>
      <label key={value}><input type="checkbox" checked={live.includes(value)} onChange={event => {
        setLive(previous => event.target.checked ? [...previous,value] : previous.filter(entry => entry!==value));setStep(0)
      }} />{value}</label>)}</div></fieldset>
    <p aria-live="polite">{step === 0 ? 'Initial heap' : step === 1 ? 'Live objects marked' : algorithm === 'Copying' ? 'Destination space' : 'After collection'}</p>
    {step === 2 && algorithm === 'Copying' && <><p>Source space after evacuation</p><Slots values={Array<string>(8).fill('')} /></>}
    <Slots values={slots} active={step > 0 ? live : []} />
    <Metrics rows={[[ 'Live objects',live.length ],['Unreachable objects',8-live.length],['Largest contiguous free run',largestFreeRun(slots)]]} />
    <div className="sim-controls">
      <Action disabled={step!==0} onClick={() => setStep(1)}>Mark live objects</Action>
      <Action disabled={step!==1} onClick={() => setStep(2)}>{algorithm === 'Copying' ? 'Evacuate live objects' : 'Collect'}</Action>
      <ResetButton onClick={() => { setStep(0);setAlgorithm('Mark-sweep');setLive(['A','C','D','G']) }} />
    </div>
  </SimulationShell>
}

function Promotion() {
  const [state,setState] = useState(youngStart)
  const [threshold,setThreshold] = useState(3)
  return <SimulationShell title="Object aging and promotion" instruction="Follow one object through a simplified generational collector. The threshold is illustrative.">
    <Slider label="Survivals before promotion" min={1} max={8} value={threshold} onChange={setThreshold} />
    <Slots values={['Eden','S0','S1','Old']} active={[state.region]} />
    <Metrics rows={[[ 'Object age',state.age ],['Location',state.region],['Reachability',state.live ? 'Reachable' : 'Unreachable']]} />
    <label><input type="checkbox" checked={state.live} disabled={state.region === 'Reclaimed'} onChange={event => setState(s => ({...s, live:event.target.checked}))} /> Object remains reachable</label>
    <div className="sim-controls">
      <Action onClick={() => setState(s => youngCollection(s,threshold))}>Young GC</Action>
      <Action onClick={() => setState(s => s.region === 'Old' && !s.live ? {...s,region:'Reclaimed'} : s)}>Collect old</Action>
      <ResetButton onClick={() => { setState(youngStart);setThreshold(3) }} />
    </div>
  </SimulationShell>
}

const workloads = {
  'Spring Boot web application': ['G1','Start with the typical HotSpot server default. Measure response time, allocation rate, pause distribution and heap utilization.'],
  'Large batch-processing job': ['Parallel GC','Evaluate throughput and total elapsed time. Its stop-the-world pauses can be longer.'],
  'Latency-sensitive service': ['ZGC or Shenandoah','Evaluate pause latency alongside CPU use, available memory, throughput and JVM distribution support.'],
  'Small command-line application': ['Serial GC','Evaluate simplicity and low collector-thread overhead when the heap and workload are small.'],
} as const
type Workload = keyof typeof workloads
function Collector() {
  const [type,setType] = useState<Workload>('Spring Boot web application')
  const [name,reason] = workloads[type]
  return <SimulationShell title="Garbage collector selector" instruction="Choose a Java 17 workload and see which collectors to evaluate first.">
    <Select label="Application type" options={Object.keys(workloads) as Workload[]} value={type} onChange={setType} />
    <Metrics rows={[[ 'Collector to evaluate first', name ]]} />
    <p role="status">{reason}</p>
  </SimulationShell>
}

const strengths = ['Strong reference','SoftReference','WeakReference','PhantomReference'] as const
const referenceNotes = [
  'A live strong path keeps the referent strongly reachable.',
  'The collector may clear soft references according to its memory-sensitive policy.',
  'The collector can clear weak references when the referent becomes weakly reachable.',
  'A registered reference can provide notification after the referent becomes phantom reachable. get() always returns null.',
]
function References() {
  const [type,setType] = useState<typeof strengths[number]>('WeakReference')
  const [strong,setStrong] = useState(false)
  const kind = strengths.indexOf(type)
  const status = strong || kind===0 ? 'Strongly reachable' : ['Strongly reachable','Softly reachable','Weakly reachable','Phantom reachability candidate'][kind]
  return <SimulationShell title="Reference-strength explorer" instruction="Compare Java reference categories and the effect of an independent strong path.">
    <Select label="Reference held by the application" options={strengths} value={type} onChange={setType} />
    <label><input type="checkbox" checked={strong} onChange={event => setStrong(event.target.checked)} /> Another live strong reference exists</label>
    <ObjectGraph description={status} rows={[[{id:'ref',title:type,kind:'reference'}, strong ? {id:'strong',title:'Strong path',kind:'reference'} : null],
      [{id:'target',title:'Referent object',details:[status]}]]}
      edges={[{from:'ref',to:'target',style:kind ? 'dependency' : 'reference'},...(strong ? [{from:'strong',to:'target'}] : [])]} />
    <p role="status">{referenceNotes[kind]} Collection timing is unspecified.</p>
  </SimulationShell>
}

function Cache() {
  const [mode,setMode] = useState('Unbounded cache')
  const [requests,setRequests] = useState(10)
  const [payload,setPayload] = useState(1)
  const kept = retainedEntries(requests,mode==='Bounded cache')
  return <SimulationShell title="Cache retention experiment" instruction="Compare cumulative retained payload with a cache limited to ten entries.">
    <Select label="Retention policy" options={['Unbounded cache','Bounded cache']} value={mode} onChange={setMode} />
    <Slider label="Processed requests" min={0} max={100} value={requests} onChange={setRequests} />
    <Slider label="MiB per request" min={1} max={10} value={payload} onChange={setPayload} />
    <Metrics rows={[[ 'Retained arrays', kept ],['Calculated retained payload', kept*payload+' MiB' ]]} />
    <svg className="java-core-plot" viewBox="0 0 350 130" role="img" aria-label="Unbounded retention grows linearly. Bounded retention levels off at ten requests.">
      <path d="M35 10 V105 H335" fill="none" stroke="currentColor" />
      <path d="M35 105 L335 15" fill="none" stroke="#21876b" strokeWidth="3" />
      <path d="M35 105 L65 96 H335" fill="none" stroke="#cf891b" strokeDasharray="5 3" strokeWidth="3" />
      <path d={'M'+(35+requests*3)+' 10 V105'} fill="none" stroke="currentColor" strokeDasharray="2 3" />
      <text fill="currentColor" x="39" y="123" fontSize="12">0</text>
      <text fill="currentColor" x="260" y="123" fontSize="12">100 requests</text>
      <text fill="currentColor" x="44" y="28" fontSize="12">{100*payload} MiB at the top of the scale</text>
    </svg>
    <p className="sim-caption">Solid line shows unbounded retention. Dashed line shows retention capped at ten arrays. The model calculates array payload, separate from measured heap use.</p>
  </SimulationShell>
}

const budgetLimits = [
  ['Available memory (MiB)', 128, 8192],['Maximum heap (MiB)',64,8192],
  ['Thread count',1,1000],['Stack reservation per thread (MiB)',1,8],['Other JVM memory estimate (MiB)',0,2048],
] as const
function Budget() {
  const [values,setValues] = useState([2048,1024,100,1,300])
  const [available,heap,threads,stack,other] = values
  const output = budget(available,heap,threads,stack,other)
  return <SimulationShell title="JVM memory budgeting calculator" instruction="Estimate a capacity envelope using heap, thread stacks and other JVM memory.">
    {budgetLimits.map(([label,min,max],i) => <Slider key={label} label={label} value={values[i]} min={min} max={max}
      onChange={value => setValues(previous => previous.map((v,j) => i===j ? value : v))} />)}
    <Metrics rows={[[ 'Modeled budget',output.modeled+' MiB' ],['Remaining',output.remaining+' MiB']]} />
    <CapacityBar total={Math.max(available,output.modeled)} segments={[
      ['Maximum heap',heap],['Stack reservation',output.stacks],['Other JVM memory',other],['Free budget',Math.max(0,output.remaining)],
    ]} />
    {output.remaining<0 && <p role="status">Modeled budget exceeds available capacity by {-output.remaining} MiB.</p>}
    <p className="sim-caption">Reservation, commitment and resident RAM are different measurements. This envelope depends on the estimates supplied.</p>
  </SimulationShell>
}

function Enclosing() {
  const [outer,setOuter] = useState<'A'|'B'>('A')
  const [serial,setSerial] = useState(1)
  const [a,setA] = useState(100)
  const [b,setB] = useState(200)
  const create = (instance:'A'|'B') => { setOuter(instance);setSerial(previous => previous+1) }
  return <SimulationShell title="Enclosing-instance experiment" instruction="Each construction creates a distinct Inner tied to the Outer you selected.">
    <div className="java-oop-fields"><Slider label="Outer A number" min={0} max={500} value={a} onChange={setA} />
      <Slider label="Outer B number" min={0} max={500} value={b} onChange={setB} /></div>
    <div className="sim-controls"><Action onClick={() => create('A')}>outerA.new Inner()</Action>
      <Action onClick={() => create('B')}>outerB.new Inner()</Action></div>
    <ObjectGraph description={'Inner '+serial+' encloses Outer '+outer}
      rows={[[{id:'A',title:'Outer A',details:['number = '+a]},{id:'B',title:'Outer B',details:['number = '+b]}],
        [{id:'inner',title:'Inner #'+serial}]]} edges={[{from:'inner',to:outer}]} />
    <SimConsole>{outer==='A' ? a : b}</SimConsole>
  </SimulationShell>
}

const initSteps = ['Parent static','Child static','Parent field','Parent instance block','Parent constructor',
  'Child field','Child instance block','Child constructor']
function Initialize() {
  const [object,setObject] = useState('First object')
  const [step,setStep] = useState(0)
  const sequence = object==='First object' ? initSteps : initSteps.slice(2)
  const printed = sequence.slice(0,step)
  return <SimulationShell title="Initialization execution lab" instruction="Trace the first and second object. The timeline omits allocation and Object’s constructor.">
    <Choices label="Object construction" options={[[ 'First object','First object' ],['Second object','Second object']]} value={object}
      onChange={value => { setObject(value);setStep(0) }} />
    <ol className="java-core-frames">{sequence.map((value,i) => <li key={value} className={step===i+1 ? 'java-core-active' : undefined}>{value}</li>)}</ol>
    <Metrics rows={[[ 'Parent field a',printed.includes('Parent field') ? 10 : 0 ],['Child field b',printed.includes('Child field') ? 20 : 0]]} />
    <SimConsole>{printed.join('\n') || 'No output yet'}</SimConsole>
    <StepControls step={step} last={sequence.length} onStep={setStep} runAll />
  </SimulationShell>
}

function VirtualMemoryLab() {
  const [state,setState] = useState(labStart)
  const [mode,setMode] = useState('Bounded')
  const free = capacity-state.retained-state.garbage
  const allocate = (count:number) => setState(previous => memoryLab(previous,{action:'allocate',count,bounded:mode==='Bounded'}))
  return <SimulationShell title="Virtual MemoryLab" instruction="Allocate 256 KiB blocks in a modeled 32 MiB area. Bounded mode keeps the most recent eight when allocating.">
    <Choices label="Retention mode" value={mode} options={[[ 'Bounded','Bounded' ],['Growing','Growing']]} onChange={setMode} />
    <Metrics rows={[[ 'Requests processed',state.requests ],['Simulated GC cycles',state.cycles]]} />
    <CapacityBar total={32} segments={[[ 'Reachable payload',state.retained*blockMiB ],
      ['Unreclaimed garbage',state.garbage*blockMiB],['Free capacity',free*blockMiB]]} />
    <div className="java-core-blocks" aria-label="Modeled block positions" role="img">
      {state.blocks.map((block,index) => <span key={index} aria-hidden="true" data-segment={block ? block.reachable ? 0 : 1 : 3} />)}
    </div>
    <div className="sim-controls">
      <Action onClick={() => allocate(1)}>Allocate 1 block</Action>
      <Action onClick={() => allocate(10)}>Allocate 10 blocks</Action>
      <Action onClick={() => setState(previous => memoryLab(previous,{action:'collect'}))}>Run simulated GC</Action>
      <Action onClick={() => setState(previous => memoryLab(previous,{action:'clear'}))}>Clear collection</Action>
      <ResetButton onClick={() => {setState(labStart);setMode('Bounded')}} />
    </div>
    {state.refused>0 && <p role="status">Capacity exhausted. {state.refused} requested blocks could not be allocated.</p>}
    <p className="sim-caption">Clearing or evicting removes references. Only a collection frees the corresponding modeled storage.</p>
  </SimulationShell>
}

export const memoryLabs = {
  'jvm-stack':StackLab, bytecode:Bytecode, 'memory-placement':PlacementLab, 'class-loading':ClassLoading,
  'gc-reachability':Reachability, 'gc-algorithms':Algorithms, promotion:Promotion, collector:Collector,
  references:References, cache:Cache, budget:Budget, enclosing:Enclosing, initialization:Initialize, 'memory-lab':VirtualMemoryLab,
}
