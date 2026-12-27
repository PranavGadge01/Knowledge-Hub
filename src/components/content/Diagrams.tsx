import { CaseDrawing } from './experiments/Cases'
import { StepPlayback } from './StepPlayback'
import { Inspect } from './Inspect'
import { conceptCases } from './concept-examples'
import { LockGraph } from './LockGraph'
import { Flow } from './VisualFlow'
export { Flow } from './VisualFlow'
import { useState } from 'react'
import { ArrowDown, Cable, CircuitBoard, Cpu, FileArchive, Layers3 } from 'lucide-react'

type Item = { label: string; detail?: string }
const platformItems = [
  { label: 'Windows', detail: 'Windows JVM → Windows OS / CPU' },
  { label: 'Linux', detail: 'Linux JVM → Linux OS / CPU' },
  { label: 'macOS', detail: 'macOS JVM → macOS / CPU' },
]
const timeline: [string, string, string][] = [
  ['1995', 'Java introduced', 'Portability and object-oriented programming.'],
  ['2004', 'Java 5', 'Generics, annotations, enums, autoboxing, enhanced for.'],
  ['2014', 'Java 8', 'Lambdas, Stream API, functional interfaces, Optional.'],
  ['2017', 'Java 9', 'Module system and JShell.'],
  ['2018', 'Java 11 · LTS', 'Standard HTTP Client and improvements to existing APIs.'],
  ['2021', 'Java 17 · LTS', 'Sealed classes and a modern enterprise baseline.'],
  ['2023', 'Java 21 · LTS', 'Virtual threads, record patterns, pattern matching for switch.'],
  ['2025', 'Java 25 · LTS', 'Language and JVM improvements.'],
]

const releaseExamples = [
  'Compile Hello.java once, then run its class file on two machines with compatible JVMs.',
  'List<String> names rejects names.add(42) at compile time. The element type travels with the declaration.',
  'names.stream().filter(s -> !s.isEmpty()).count() counts only the nonempty names.',
  'Type 6 * 7 in JShell and inspect 42 without creating a class file yourself.',
  'HttpClient.newHttpClient() creates the standard client that can send a request to a web API.',
  'A sealed Shape can permit just Circle and Square as direct subclasses. Another direct subclass fails to compile.',
  'Thread.startVirtualThread(task) schedules a virtual thread. Blocking for I/O can free its carrier to do other work.',
  'A compact source file can declare void main() and call IO.println("Hello") without an explicit class declaration.',
]

function ReleaseTimeline() {
  const [index,select] = useState(0)
  const [year,title,description] = timeline[index]
  const elapsed = Number(year) - Number(timeline[0][0])
  const span = Number(timeline[timeline.length-1][0]) - Number(timeline[0][0])
  return <figure className="diagram release-history" data-case="java-timeline">
    <div className="release-readout"><strong>{year} · {title}</strong><span>{elapsed ? '+'+elapsed+' years' : 'Launch'}</span></div>
    <div className="release-scale" aria-hidden="true">
      <div style={{width:100*elapsed/span+'%'}}/>
      {timeline.map(([date])=><i key={date} style={{left:100*(Number(date)-Number(timeline[0][0]))/span+'%'}}/>)}
    </div>
    <div className="release-years" role="group" aria-label="Choose a release">
      {timeline.map(([date],i)=><button type="button" key={date} onClick={()=>select(i)} aria-pressed={i===index}>{date}</button>)}
    </div>
    <div className="release-feature" aria-live="polite" aria-atomic="true">
      <div key={year}><b className="sr-only">{title} </b>{description}
        <div>{releaseExamples[index]}</div>
      </div>
    </div>
    <details><summary>Compare all releases</summary>
      <ol className="timeline">{timeline.map(([date,label,detail],i)=><li key={date} data-spot={index===i}><time>{date}</time><b>{label}</b><span>{detail}</span></li>)}</ol>
    </details>
    <figcaption>Selected Java releases in the source. LTS support periods depend on the vendor.</figcaption>
  </figure>
}

function DiagramCard({ title, items }: { title: string; items: Item[] }) {
  return <div className="diagram-card"><strong>{title}</strong><ul>{items.map(item => <li key={item.label}><b>{item.label}</b>{item.detail && <span>{item.detail}</span>}</li>)}</ul></div>
}

function Platform() {
  const [target, setTarget] = useState(1)
  const system = platformItems[target].label
  return <figure className="diagram platform-comparison">
    <div className="sim-controls" role="group" aria-label="Choose the target operating system">
      <strong>Run on</strong>
      {platformItems.map(({label},i)=><button type="button" className="button" key={label}
        onClick={()=>setTarget(i)} aria-pressed={target===i}>{label}</button>)}
    </div>
    <div className="diagram-grid">
      <div><h4>Native C++ executable</h4><Flow experiment="native-host" states={['Source text still needs compilation.', 'The compiler targets Windows and a particular CPU architecture.', target===0?'This target matches the example binary.':'The target differs. Rebuild for '+system+' or supply compatibility support.']} steps={['C++ source', 'Windows compiler', 'Application.exe']} />
        <div className="platform-result" data-supported={target===0} aria-live="polite">
          <b>{target===0?'Runs on Windows':'Cannot run directly on '+system}</b>
          {target===0?'The binary matches its target.':'Rebuild for '+system+' or use a compatibility layer.'}
        </div>
      </div>
      <div><h4>Java bytecode</h4><Flow experiment="bytecode-host" states={['The source is the same for all three targets.', 'javac emits JVM instructions rather than host machine code.', 'A compatible '+system+' JVM can execute this same class file.']} steps={['Main.java', 'javac', 'Main.class']} />
        <div className="platform-result" data-supported="true" aria-live="polite">
          <b>Same class file</b>{platformItems[target].detail}
        </div>
      </div>
    </div>
    <figcaption>Java moves the platform-specific work to a compatible JVM implementation. Libraries, native code and OS assumptions can still limit portability.</figcaption>
  </figure>
}

const pauses = [
  { cause:'Busy monitor', state:'BLOCKED', reason:'Another thread holds the monitor. This thread becomes runnable when it acquires that monitor.' },
  { cause:'join()', state:'WAITING', reason:'The target thread is still alive. Once it finishes, the joining thread can continue.' },
  { cause:'sleep(100)', state:'TIMED_WAITING', reason:'The requested sleep lasts 100 ms. When the timer expires the thread is eligible to run again.' },
]

function ThreadLifecycleDiagram() {
  const [index, select] = useState(0)
  const pause = pauses[index]
  return <figure className="diagram">
    <h4>What makes a thread pause?</h4>
    <div className="sim-controls" role="group" aria-label="Reason for waiting">
      {pauses.map(({cause},i)=><button key={cause} type="button" className="button"
        aria-pressed={i===index} onClick={()=>select(i)}>{cause}</button>)}
    </div>
    <Flow experiment="thread-life" states={['The Thread instance exists but has not started.', 'start makes the thread eligible to execute.', pause.reason, 'The thread can be scheduled again. This does not guarantee immediate CPU time.', 'run has finished. Calling start again on this instance would fail.']} key={index} steps={['NEW','RUNNABLE',pause.state,'RUNNABLE','TERMINATED']}/>
    <div className="sim-stage" aria-live="polite"><strong>{pause.state}</strong><p>{pause.reason}</p></div>
    <figcaption>Calling start() makes a new thread runnable. RUNNABLE covers both eligibility and execution. When run() returns, the thread terminates.</figcaption>
  </figure>
}

function DeadlockCycleDiagram() {
  return <figure className="diagram">
    <Inspect label="Lock order" items={[
      ['Opposite order','Thread 1 holds A and needs B. Thread 2 holds B and needs A. Neither can finish and release its lock.'],
      ['Both take B first','In this run Thread 2 obtained B first, then A. Thread 1 waits for B without holding A. Thread 2 can finish and release both locks.']
    ]}>{i=><LockGraph key={i} cyclic={i===0} first="B" second="A"/>}</Inspect>
  </figure>
}

function Jdk() {
  const tiers = ['JDK', 'Runtime environment', 'JVM']
  const info = [
    'Develop, compile, inspect, debug, and package applications. Example tools include javac, javap, jar, javadoc and jdb.',
    'Supply Java libraries and supporting runtime components. Examples include java.lang, java.util, java.io and java.sql.',
    'Load and verify class files, execute bytecode, and manage runtime memory and threads.',
  ]
  const [active, select] = useState(0)
  return <figure className="diagram"><div className="nested">
    <div className="tier"><button type="button" className={`button ${active === 0 ? 'selected' : ''}`} aria-pressed={active === 0} onClick={() => select(0)}>JDK · Development tools</button><code>javac · javap · jar · javadoc · jdb</code>
      <div className="tier"><button type="button" className={`button ${active === 1 ? 'selected' : ''}`} aria-pressed={active === 1} onClick={() => select(1)}>Runtime environment · Libraries</button><code>java.lang · java.util · java.io · java.sql</code>
        <div className="tier"><button type="button" className={`button ${active === 2 ? 'selected' : ''}`} aria-pressed={active === 2} onClick={() => select(2)}>JVM · bytecode execution</button></div>
      </div>
    </div>
  </div><div className="sim-stage" aria-live="polite"><strong>{tiers[active]}</strong><p>{info[active]}</p></div>
  <figcaption>Conceptual containment. Modern JDKs can deliver these components in a modular runtime image.</figcaption></figure>
}

const architecture: Item[] = [
  { label: 'Class loader subsystem', detail: 'Loads classes, links them through verification, preparation and resolution, and initializes them when required.' },
  { label: 'Heap', detail: 'Shared runtime data area for class instances and arrays.' },
  { label: 'Method area', detail: 'Shared logical area for per-class structures and runtime constant pools. HotSpot Metaspace is one implementation detail for class metadata.' },
  { label: 'JVM stacks', detail: 'A per-thread stack holds invocation frames, local variables and operand stacks.' },
  { label: 'PC registers', detail: 'One per thread. The register points to the current JVM instruction for a non-native method.' },
  { label: 'Native method stacks', detail: 'Per-thread execution support for native methods when an implementation uses these stacks.' },
  { label: 'Interpreter and JIT compiler', detail: 'The interpreter executes bytecode instructions. A JIT can compile selected code to machine instructions.' },
  { label: 'Garbage collector', detail: 'Reclaims memory used by unreachable objects according to the collector’s policy.' },
  { label: 'JNI and native libraries', detail: 'The Java Native Interface links compatible Java and native code, such as C or C++ libraries.' },
]

const loading: Item[] = [
  { label: 'Loading', detail: 'Obtain a binary representation and create a class representation. count is declared as an ordinary static int.' },
  { label: 'Verification', detail: 'Check class-file structure, operand types and valid control flow.' },
  { label: 'Preparation', detail: 'Create the static field and give count its default value, 0.' },
  { label: 'Resolution', detail: 'Turn symbolic references into runtime references. Some resolution may happen lazily.' },
  { label: 'Initialization', detail: 'Execute the explicit initializer. count now becomes 25.' },
]

const jars: Item[] = [
  { label: 'Library JAR', detail: 'Classes and resources that can be placed on the classpath or module path.' },
  { label: 'Executable JAR', detail: 'META-INF/MANIFEST.MF declares Main-Class. Run it with java -jar hello.jar.' },
  { label: 'Fat / Uber JAR', detail: 'Bundles application classes with their dependencies. Packaging conventions vary by build tool.' },
  { label: 'Sources JAR', detail: 'Contains .java source files for reading and navigation in an IDE.' },
  { label: 'Javadoc JAR', detail: 'Contains generated API documentation.' },
]
const errors: Item[] = [
  { label: 'Compilation', detail: 'int x = "Hello"; fails before execution because a String cannot be assigned to int.' },
  { label: 'Runtime', detail: 'With x = 0, evaluating 10 / x throws ArithmeticException during execution.' },
  { label: 'Logical', detail: 'Adding the length and width produces a number but fails to compute rectangle area. Multiply them.' },
  { label: 'ClassNotFoundException', detail: 'Explicit loading, such as Class.forName, cannot find the requested class. Check the runtime classpath.' },
  { label: 'NoClassDefFoundError', detail: 'The JVM cannot use a needed definition during execution. Investigate missing dependencies or the initial initialization failure.' },
]
function Explorer({ title, items, caption, children, after }: { title: string; items: Item[]; caption?: string; children?: React.ReactNode; after?: (active: number) => React.ReactNode }) {
  const [active, select] = useState(0)
  return <figure className="diagram">
    <h4>{title}</h4>{children}
    <div className="stage-track">{items.map((item, i) => <button key={item.label} className={`button ${active === i ? 'selected' : ''}`} type="button" aria-pressed={active === i} onClick={() => select(i)}>{item.label}</button>)}</div>
    <CaseDrawing id={title} active={active}/>
    <div className="sim-stage" aria-live="polite"><strong>{items[active].label}</strong><p>{items[active].detail}</p>{after?.(active)}</div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

function Warmup() {
  const [percent,seek]=useState(52)
  const t = percent/100
  // Evaluate the same cubic Bézier segments as the curve below.
  const segment=t<.35?[57,173,154,174,162,139,211,110]:t<.7?[211,110,269,65,304,58,364,57]:[364,57,424,56,448,55,495,55]
  const u=t<.35?t/.35:t<.7?(t-.35)/.35:(t-.7)/.3
  const at=(i:number)=>segment[i]*(1-u)**3+3*segment[i+2]*u*(1-u)**2+3*segment[i+4]*u*u*(1-u)+segment[i+6]*u**3

  return <figure className="diagram warmup"><svg viewBox="0 0 520 230" role="img" aria-label="An illustrative line rises during warm-up and levels out as optimized execution dominates.">
    <path d="M57 18V191H495M57 60H495M57 102H495M57 146H495" fill="none" stroke="var(--line)" strokeWidth="1.5" />
    <path d="M57 173C154 174 162 139 211 110C269 65 304 58 364 57C424 56 448 55 495 55V191H57Z" fill="var(--accent-soft)" />
    <path d="M57 173C154 174 162 139 211 110C269 65 304 58 364 57C424 56 448 55 495 55" fill="none" stroke="var(--accent)" strokeWidth="4" />
    <path d="M282 23V191" fill="none" stroke="var(--muted)" strokeDasharray="5 6" />
    <g fill="var(--ink)" fontSize="15"><text x="79" y="41">Warm-up</text><text x="302" y="41">Optimized execution</text><text x="190" y="219">Time / repeated execution</text><text transform="translate(24 151) rotate(-90)">Performance</text></g>
    <path d={'M'+at(0)+' '+at(1)+'V191'} stroke="var(--sand)" strokeDasharray="3 3"/>
    <circle cx={at(0)} cy={at(1)} r="7" fill="var(--sand)" stroke="var(--surface)" strokeWidth="3"/>
  </svg>
    <label className="warmup-scrub">Repeated calls<input type="range" min={0} max={100} value={percent} onChange={e=>seek(+e.target.value)}/></label>
    <div className="inspect-result" aria-live="polite">{percent<22?'Cold code starts with little profiling data. Initial measurements include startup costs.':percent<55?'Repeated calls reveal hot paths. Compilation can improve throughput even while the same bytecode is being used.':'The line flattens as optimized code handles more calls. Changing input types may invalidate an optimization.'}</div>
    <figcaption>Conceptual HotSpot warm-up curve. Real performance can fluctuate. The line represents no benchmark measurements.</figcaption></figure>
}

const threadWork = ['Process customer order', 'Fetch restaurant menu', 'Send notification']
const schedule = [0, 1, 0, 2, 1, 2]

function Threads() {
  const [step, setStep] = useState(0)
  return <figure className="diagram">
    <h4>One Java application process</h4>
    <div className="thread-grid" aria-label="Example schedule on one CPU core">
      {threadWork.map((task, lane) => <div key={task} className={schedule[step] === lane ? 'active' : undefined}>
        <b>Thread {lane + 1}</b><span>{task}</span>
        <div className="thread-slots" aria-hidden="true">{schedule.map((running, index) => <i key={index} className={running === lane ? (index === step ? 'current' : 'scheduled') : ''} />)}</div>
      </div>)}
    </div>
    <div className="sim-controls">
      <button className="button" type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous tick</button>
      <button className="button primary" type="button" disabled={step === schedule.length - 1} onClick={() => setStep(step + 1)}>Next tick</button>
      <StepPlayback step={step} last={schedule.length-1} onStep={setStep}/>
      <button className="button" type="button" onClick={() => setStep(0)}>Reset</button>
    </div>
    <p role="status">Tick {step + 1} of {schedule.length} · Thread {schedule[step] + 1} runs.</p>
    <figcaption>Illustrative schedule on one core. The operating system may choose another order. Multiple cores can execute threads in parallel.</figcaption>
  </figure>
}

export function Diagram({ id }: { id: string }) {
  switch (id) {
    case 'platform-comparison': return <Platform />
    case 'thread-lifecycle': return <ThreadLifecycleDiagram />
    case 'deadlock-cycle': return <DeadlockCycleDiagram />
    case 'java-timeline': return <ReleaseTimeline/>

    case 'spring-ecosystem': return <figure className="diagram"><Inspect id={id} items={conceptCases[id]} label="Explore a layer">{active=><div className="layers">
      <div data-spot={active===0}>Your application <small>Banking · e-commerce · management systems</small></div><ArrowDown size={17} /><div data-spot={active===1}>Spring Boot <small>Startup, configuration and conventions</small></div><ArrowDown size={17} />
      <div data-spot={active===2} className="layer-pair"><span>Spring Framework <small>IoC · DI · MVC · AOP</small></span><span>Jakarta EE APIs <small>Servlet · JPA · Validation</small></span></div><ArrowDown size={17} />
      <div data-spot={active===3}>Java SE <small>Core Java and standard libraries</small></div><ArrowDown size={17} /><div data-spot={active===4}>JVM</div></div>}</Inspect><figcaption>Typical Spring Boot applications use selected Jakarta APIs without requiring a full Jakarta EE application server.</figcaption>
    </figure>
    case 'oop': return <figure className="diagram"><Inspect id={id} items={conceptCases[id]}>{active=><div className="diagram-grid" data-pillar={active}>
      <DiagramCard title="Encapsulation" items={[{ label: 'Human', detail: 'private int age, private String name → public getters and setters' }]} />
      <DiagramCard title="Inheritance" items={[{ label: 'Vehicle → Car, Bike, Truck', detail: 'Derived classes can inherit and specialize behavior.' }]} />
      <DiagramCard title="Polymorphism" items={[{ label: 'Overload', detail: 'print(int) and print(String)' }, { label: 'Override', detail: 'Animal.makeSound() implemented by Dog, Cat or Cow' }]} />
      <DiagramCard title="Abstraction" items={[{ label: 'Driver → dashboard controls', detail: 'The controls expose useful operations while the mechanics are hidden.' }]} />
    </div>}</Inspect></figure>
    case 'threads': return <Threads />
    case 'gc': return <figure className="diagram"><Inspect label="Change references" items={conceptCases.gc}>
      {i=><div className="gc-path" data-clear={i===1}><code>{['s','s = null','s = null · t'][i]}</code><i/><strong>Student A</strong></div>}
    </Inspect></figure>
    case 'jdk': return <Jdk />
    case 'windows-env': return <figure className="diagram"><DiagramCard title="Windows environment variables" items={[{ label: 'JAVA_HOME', detail: 'C:\\Program Files\\Java\\jdk-21' }, { label: 'Path → add entry', detail: '%JAVA_HOME%\\bin' }]} /><Inspect id={id} items={conceptCases[id]}/><figcaption>Apply the changes and reopen your terminal. The installation directory depends on your distribution.</figcaption></figure>
    case 'jvm': return <Explorer title="JVM architecture explorer" items={architecture} caption="Logical JVM architecture with common HotSpot execution mechanisms. The specification permits different implementation strategies.">
      <Flow experiment="jvm-path" states={['The compiler has produced bytecode and symbolic names.', 'Loading creates the class representation and linking checks it.', 'A method call uses a frame while objects live in the shared heap.', 'The VM executes instructions and can reclaim unreachable storage.', 'Only operations requiring native code take this optional route.']} steps={['.class files', 'Class loader subsystem', 'Runtime data areas', 'Execution and memory management', 'JNI / native libraries']} />
      <div className="diagram-grid"><DiagramCard title="Shared" items={architecture.slice(1, 3).map(({ label }) => ({ label }))} /><DiagramCard title="Per thread" items={architecture.slice(3, 6).map(({ label }) => ({ label }))} /></div>
    </Explorer>
    case 'class-loading': return <Explorer title="Class-loading lifecycle" items={loading} caption="Verification, preparation and resolution are parts of linking. Resolution can occur after initialization for references that have not been needed." after={i => <code>{i < 2 ? 'static int count = 25; · storage not shown yet' : `count = ${i === 4 ? 25 : 0}`}</code>} />
    case 'jit-warmup': return <Warmup />
    case 'jar': return <Explorer title="JAR packaging explorer" items={jars}><Flow experiment="archive" states={['Prepare the compiled classes and the resources needed by this application.', 'jar packages entries under their archive paths.', 'An executable archive additionally needs an appropriate entry point.']} steps={['Class files · resources · manifest', 'jar', 'Application.jar']} /><div className="archive-label"><FileArchive size={18} /> ZIP-based archive</div></Explorer>
    case 'errors': return <Explorer title="Debugging error explorer" items={errors} />
    case 'mental-model': return <figure className="diagram"><Flow experiment="run-java" states={['Source code describes behavior.', 'Compilation checks types.', 'The class file contains JVM instructions.', 'A compatible runtime executes those instructions.', 'Native machine instructions run on this host.']} steps={['Java source (.java)', 'javac', 'Bytecode (.class)', 'JVM', 'OS / CPU']} /><div className="diagram-grid"><DiagramCard title="Inside the JVM" items={[
      { label: 'Class loader', detail: 'Loads definitions' }, { label: 'Execution engine', detail: 'Interpreter and JIT' },
      { label: 'Runtime memory', detail: 'Heap, stack and metadata' }, { label: 'Garbage collector', detail: 'Reclaims unreachable objects' },
    ]} /></div><div className="diagram-legend"><Layers3 size={16} /> Runtime data <Cpu size={16} /> Execution <Cable size={16} /> Host platform <CircuitBoard size={16} /> Native code</div></figure>
    default: throw new Error(`Unknown diagram: ${id}`)
  }
}
