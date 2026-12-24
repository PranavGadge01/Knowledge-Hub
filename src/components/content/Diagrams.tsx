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
      <div><h4>Native C++ executable</h4><Flow steps={['C++ source', 'Windows compiler', 'Application.exe']} />
        <div className="platform-result" data-supported={target===0} aria-live="polite">
          <b>{target===0?'Runs on Windows':'Cannot run directly on '+system}</b>
          {target===0?'The binary matches its target.':'Rebuild for '+system+' or use a compatibility layer.'}
        </div>
      </div>
      <div><h4>Java bytecode</h4><Flow steps={['Main.java', 'javac', 'Main.class']} />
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
    <Flow key={index} steps={['NEW','RUNNABLE',pause.state,'RUNNABLE','TERMINATED']}/>
    <div className="sim-stage" aria-live="polite"><strong>{pause.state}</strong><p>{pause.reason}</p></div>
    <figcaption>Calling start() makes a new thread runnable. RUNNABLE covers both eligibility and execution. When run() returns, the thread terminates.</figcaption>
  </figure>
}

function DeadlockCycleDiagram() {
  return <figure className="diagram">
    <LockGraph cyclic first="B" second="A"/>
    <figcaption>Thread 1 holds A and needs B. Thread 2 holds B and needs A. Neither can finish and release its lock.</figcaption>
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
    <div className="sim-stage" aria-live="polite"><strong>{items[active].label}</strong><p>{items[active].detail}</p>{after?.(active)}</div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

function Warmup() {
  return <figure className="diagram warmup"><svg viewBox="0 0 520 230" role="img" aria-label="An illustrative line rises during warm-up and levels out as optimized execution dominates.">
    <path d="M57 18V191H495M57 60H495M57 102H495M57 146H495" fill="none" stroke="var(--line)" strokeWidth="1.5" />
    <path d="M57 173C154 174 162 139 211 110C269 65 304 58 364 57S448 55 495 55V191H57Z" fill="var(--accent-soft)" />
    <path d="M57 173C154 174 162 139 211 110C269 65 304 58 364 57S448 55 495 55" fill="none" stroke="var(--accent)" strokeWidth="4" />
    <path d="M282 23V191" fill="none" stroke="var(--muted)" strokeDasharray="5 6" />
    <g fill="var(--ink)" fontSize="15"><text x="79" y="41">Warm-up</text><text x="302" y="41">Optimized execution</text><text x="190" y="219">Time / repeated execution</text><text transform="translate(24 151) rotate(-90)">Performance</text></g>
  </svg><figcaption>Conceptual HotSpot warm-up curve. Real performance can fluctuate. The line represents no benchmark measurements.</figcaption></figure>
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
    case 'java-timeline': return <figure className="diagram"><ol className="timeline">{timeline.map(([year, title, description]) => <li key={year}><time>{year}</time><b>{title}</b><span>{description}</span></li>)}</ol><figcaption>Selected Java releases in the source. LTS support periods depend on the vendor.</figcaption></figure>
    case 'spring-ecosystem': return <figure className="diagram layers">
      <div>Your application <small>Banking · e-commerce · management systems</small></div><ArrowDown size={17} /><div>Spring Boot <small>Startup, configuration and conventions</small></div><ArrowDown size={17} />
      <div className="layer-pair"><span>Spring Framework <small>IoC · DI · MVC · AOP</small></span><span>Jakarta EE APIs <small>Servlet · JPA · Validation</small></span></div><ArrowDown size={17} />
      <div>Java SE <small>Core Java and standard libraries</small></div><ArrowDown size={17} /><div>JVM</div><figcaption>Typical Spring Boot applications use selected Jakarta APIs without requiring a full Jakarta EE application server.</figcaption>
    </figure>
    case 'oop': return <figure className="diagram diagram-grid">
      <DiagramCard title="Encapsulation" items={[{ label: 'Human', detail: 'private int age, private String name → public getters and setters' }]} />
      <DiagramCard title="Inheritance" items={[{ label: 'Vehicle → Car, Bike, Truck', detail: 'Derived classes can inherit and specialize behavior.' }]} />
      <DiagramCard title="Polymorphism" items={[{ label: 'Overload', detail: 'print(int) and print(String)' }, { label: 'Override', detail: 'Animal.makeSound() implemented by Dog, Cat or Cow' }]} />
      <DiagramCard title="Abstraction" items={[{ label: 'Driver → dashboard controls', detail: 'The controls expose useful operations while the mechanics are hidden.' }]} />
    </figure>
    case 'threads': return <Threads />
    case 'gc': return <figure className="diagram diagram-grid"><DiagramCard title="Before" items={[{ label: 's → Student', detail: 'Reachable through s.' }]} /><DiagramCard title="After s = null" items={[{ label: 's → null', detail: 'Student is eligible for collection if no other live reference reaches it.' }]} /></figure>
    case 'jdk': return <Jdk />
    case 'windows-env': return <figure className="diagram"><DiagramCard title="Windows environment variables" items={[{ label: 'JAVA_HOME', detail: 'C:\\Program Files\\Java\\jdk-21' }, { label: 'Path → add entry', detail: '%JAVA_HOME%\\bin' }]} /><figcaption>Apply the changes and reopen your terminal. The installation directory depends on your distribution.</figcaption></figure>
    case 'jvm': return <Explorer title="JVM architecture explorer" items={architecture} caption="Logical JVM architecture with common HotSpot execution mechanisms. The specification permits different implementation strategies.">
      <Flow steps={['.class files', 'Class loader subsystem', 'Runtime data areas', 'Execution and memory management', 'JNI / native libraries']} />
      <div className="diagram-grid"><DiagramCard title="Shared" items={architecture.slice(1, 3).map(({ label }) => ({ label }))} /><DiagramCard title="Per thread" items={architecture.slice(3, 6).map(({ label }) => ({ label }))} /></div>
    </Explorer>
    case 'class-loading': return <Explorer title="Class-loading lifecycle" items={loading} caption="Verification, preparation and resolution are parts of linking. Resolution can occur after initialization for references that have not been needed." after={i => <code>{i < 2 ? 'static int count = 25; · storage not shown yet' : `count = ${i === 4 ? 25 : 0}`}</code>} />
    case 'jit-warmup': return <Warmup />
    case 'jar': return <Explorer title="JAR packaging explorer" items={jars}><Flow steps={['Class files · resources · manifest', 'jar', 'Application.jar']} /><div className="archive-label"><FileArchive size={18} /> ZIP-based archive</div></Explorer>
    case 'errors': return <Explorer title="Debugging error explorer" items={errors} />
    case 'mental-model': return <figure className="diagram"><Flow steps={['Java source (.java)', 'javac', 'Bytecode (.class)', 'JVM', 'OS / CPU']} /><div className="diagram-grid"><DiagramCard title="Inside the JVM" items={[
      { label: 'Class loader', detail: 'Loads definitions' }, { label: 'Execution engine', detail: 'Interpreter and JIT' },
      { label: 'Runtime memory', detail: 'Heap, stack and metadata' }, { label: 'Garbage collector', detail: 'Reclaims unreachable objects' },
    ]} /></div><div className="diagram-legend"><Layers3 size={16} /> Runtime data <Cpu size={16} /> Execution <Cable size={16} /> Host platform <CircuitBoard size={16} /> Native code</div></figure>
    default: throw new Error(`Unknown diagram: ${id}`)
  }
}
